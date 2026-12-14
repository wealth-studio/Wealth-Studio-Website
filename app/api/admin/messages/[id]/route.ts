import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin";

export const dynamic = "force-dynamic";
const paramsSchema = z.object({ id: z.string().uuid() });

async function authorize(request: NextRequest) {
  const origin = request.headers.get("origin");
  let originHost = "";
  try { originHost = origin ? new URL(origin).host : ""; } catch { /* invalid Origin header */ }
  if (!originHost || originHost !== request.headers.get("host")) return { response: NextResponse.json({ error: "Request could not be verified." }, { status: 403 }) };
  const session = await getAdminSession();
  if (!session.user || !session.supabase) return { response: NextResponse.json({ error: session.error ?? "Unauthorized." }, { status: session.error ? 503 : 401 }) };
  return { supabase: session.supabase };
}

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, context: Context) {
  const auth = await authorize(request);
  if (!auth.supabase) return auth.response;
  const id = paramsSchema.safeParse(await context.params);
  if (!id.success) return NextResponse.json({ error: "Invalid message id." }, { status: 400 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = z.object({ isRead: z.boolean() }).strict().safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid message status." }, { status: 400 });
  const { data, error } = await auth.supabase.from("contact_messages").update({ is_read: parsed.data.isRead }).eq("id", id.data.id).select("id,is_read").maybeSingle();
  if (error) return NextResponse.json({ error: "Message could not be updated." }, { status: 503 });
  if (!data) return NextResponse.json({ error: "Message not found." }, { status: 404 });
  return NextResponse.json({ message: data }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: NextRequest, context: Context) {
  const auth = await authorize(request);
  if (!auth.supabase) return auth.response;
  const id = paramsSchema.safeParse(await context.params);
  if (!id.success) return NextResponse.json({ error: "Invalid message id." }, { status: 400 });
  const { data, error } = await auth.supabase.from("contact_messages").delete().eq("id", id.data.id).select("id").maybeSingle();
  if (error) return NextResponse.json({ error: "Message could not be deleted." }, { status: 503 });
  if (!data) return NextResponse.json({ error: "Message not found." }, { status: 404 });
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
