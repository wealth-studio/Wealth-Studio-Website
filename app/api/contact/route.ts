import "server-only";
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const cleanLine = (max: number) => z.string().transform((value) => value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim()).pipe(z.string().min(1).max(max));
const submissionSchema = z.object({
  name: cleanLine(120).pipe(z.string().min(2)),
  email: z.string().trim().email().max(254),
  subject: cleanLine(160).pipe(z.string().min(3)),
  message: z.string().transform((value) => value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim()).pipe(z.string().min(10).max(5000)),
  website: z.string().max(200).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
}).strict();

function json(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBoundedJson(request: NextRequest): Promise<unknown> {
  if (!request.body) throw new Error("EMPTY_BODY");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 12_000) {
      await reader.cancel();
      throw new Error("BODY_TOO_LARGE");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  let originHost = "";
  try { originHost = origin ? new URL(origin).host : ""; } catch { /* invalid Origin header */ }
  if (!originHost || originHost !== request.headers.get("host")) return json({ error: "Request could not be verified." }, 403);
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 12_000) return json({ error: "Your message is too large." }, 413);

  let raw: unknown;
  try { raw = await readBoundedJson(request); } catch (error) {
    if (error instanceof Error && error.message === "BODY_TOO_LARGE") return json({ error: "Your message is too large." }, 413);
    return json({ error: "Please submit the form again." }, 400);
  }
  const parsed = submissionSchema.safeParse(raw);
  if (!parsed.success) return json({ error: "Please check each field and try again." }, 400);
  const data = parsed.data;
  // Quietly accept honeypot submissions without saving or alerting spammers.
  if (data.website) return json({ ok: true, message: "Thanks — your message has been received.", emailSent: true });
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < 2500 || elapsed > 2 * 60 * 60 * 1000) return json({ error: "Please take a moment to review your message and submit again." }, 400);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;
  const rateSalt = process.env.CONTACT_RATE_LIMIT_SALT;
  if (!supabaseUrl || !supabaseSecretKey || !rateSalt || !process.env.RESEND_API_KEY || !process.env.RESEND_FROM || !process.env.CONTACT_NOTIFICATION_EMAIL) {
    return json({ error: "The contact form is being configured. Please email wealthstudioofficial@gmail.com directly for now." }, 503);
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const requestIp = request.headers.get("x-real-ip") ?? forwardedFor ?? "unknown";
  const ipHash = createHash("sha256").update(`${rateSalt}:${requestIp}`).digest("hex");
  // This secret key stays in this server-only route. The public publishable key
  // cannot call the write RPC, so clients cannot bypass the server rate limit.
  const supabase = createClient(supabaseUrl, supabaseSecretKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const { data: messageId, error: insertError } = await supabase.rpc("create_contact_message", {
    p_name: data.name,
    p_email: data.email,
    p_subject: data.subject,
    p_message: data.message,
    p_ip_hash: ipHash,
  });
  if (insertError) {
    if (insertError.message.includes("RATE_LIMITED")) return json({ error: "Too many messages have been sent from this connection. Please try again later." }, 429);
    console.error("Contact message could not be saved.", insertError.code);
    return json({ error: "Your message could not be saved right now. Please try again shortly." }, 503);
  }
  if (!messageId) return json({ error: "Too many messages have been sent from this connection. Please try again later." }, 429);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: process.env.CONTACT_NOTIFICATION_EMAIL,
      replyTo: data.email,
      subject: `Portfolio enquiry: ${data.subject}`,
      text: `New Wealth Studio contact message\n\nFrom: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
    });
    if (error) throw error;
    return json({ ok: true, message: "Thanks — your message has been received.", emailSent: true });
  } catch (error) {
    console.error("Contact notification email could not be sent.", error instanceof Error ? error.message : "Resend error");
    return json({ ok: true, message: "Your message was saved. Email notifications are temporarily unavailable; you can reach Wealth Studio at wealthstudioofficial@gmail.com.", emailSent: false });
  }
}
