import { requireAdmin } from "@/lib/admin";
import AdminDashboard, { type ContactMessage } from "./dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { supabase, user } = await requireAdmin();
  const [total, unread, messages] = await Promise.all([
    supabase.from("contact_messages").select("id", { count: "exact", head: true }),
    supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("is_read", false),
    supabase.from("contact_messages").select("id,full_name,email,subject,message,is_read,created_at").order("created_at", { ascending: false }).limit(100),
  ]);
  const initialMessages = (messages.data ?? []) as ContactMessage[];
  const initialError = total.error || unread.error || messages.error ? "Messages could not be loaded. Check the migration and Supabase RLS setup." : null;
  return <AdminDashboard email={user.email ?? ""} initialTotal={total.count ?? 0} initialUnread={unread.count ?? 0} initialMessages={initialMessages} initialError={initialError} />;
}
