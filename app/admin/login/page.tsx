import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/admin";
import LoginForm from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session.user) redirect("/admin");
  return <main className="admin-login-shell"><Link className="admin-back" href="/">← Back to portfolio</Link><section className="admin-login-card"><p className="eyebrow">WEALTH STUDIO / PRIVATE</p><h1>Admin sign in</h1><p>Use the administrator account created in Supabase. Public registration is not available.</p>{session.error && <p className="admin-notice" role="status">{session.error}</p>}<LoginForm /><small>Access is limited to the configured admin email and its Supabase administrator role.</small></section></main>;
}
