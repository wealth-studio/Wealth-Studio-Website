import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.user || !session.supabase) return NextResponse.json({ error: session.error ?? "Unauthorized." }, { status: session.error ? 503 : 401, headers: { "Cache-Control": "no-store" } });
  const status = request.nextUrl.searchParams.get("status");
  let query = session.supabase.from("contact_messages").select("id,full_name,email,subject,message,is_read,created_at").order("created_at", { ascending: false }).limit(200);
  if (status === "read") query = query.eq("is_read", true);
  if (status === "unread") query = query.eq("is_read", false);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: "Messages could not be loaded." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  return NextResponse.json({ messages: data }, { headers: { "Cache-Control": "no-store" } });
}
