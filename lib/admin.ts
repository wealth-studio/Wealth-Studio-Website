import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAdminSession() {
  const allowedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!allowedEmail) return { user: null, supabase: null, error: "ADMIN_EMAIL is not configured." };
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user || data.user.email?.toLowerCase() !== allowedEmail) {
      return { user: null, supabase, error: null };
    }
    const { data: isAdmin, error: roleError } = await supabase.rpc("is_portfolio_admin");
    if (roleError) return { user: null, supabase, error: "Run the supplied Supabase migration and add your admin account before signing in." };
    if (isAdmin !== true) return { user: null, supabase, error: null };
    return { user: data.user, supabase, error: null };
  } catch (error) {
    return { user: null, supabase: null, error: error instanceof Error ? error.message : "Authentication is not configured." };
  }
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (session.error) redirect("/admin/login?setup=1");
  if (!session.user || !session.supabase) redirect("/admin/login");
  return { user: session.user, supabase: session.supabase };
}
