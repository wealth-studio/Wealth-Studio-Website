"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type LoginState = { error: string | null };

export async function signIn(_state: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(256),
  }).safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: "Enter a valid email and password." };

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) return { error: "Admin access is not configured yet." };
  if (parsed.data.email.toLowerCase() !== adminEmail) return { error: "Unable to sign in with that account." };

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error || !data.user || data.user.email?.toLowerCase() !== adminEmail) {
      return { error: "Unable to sign in with that account." };
    }
    const { data: isAdmin, error: roleError } = await supabase.rpc("is_portfolio_admin");
    if (roleError || isAdmin !== true) {
      await supabase.auth.signOut();
      return { error: "This account is not enabled as the portfolio administrator. Finish the Supabase setup steps first." };
    }
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Authentication is not configured yet." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
