"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { signOut } from "@/app/admin/actions";

export type ContactMessage = { id: string; full_name: string; email: string; subject: string; message: string; is_read: boolean; created_at: string };
type Props = { email: string; initialTotal: number; initialUnread: number; initialMessages: ContactMessage[]; initialError: string | null };

const messageDateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Africa/Lagos" });
const messageDateTimeFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Lagos" });

export default function AdminDashboard({ email, initialTotal, initialUnread, initialMessages, initialError }: Props) {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedId, setSelectedId] = useState<string | null>(initialMessages[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [error, setError] = useState(initialError);
  const [pending, startTransition] = useTransition();
  const unreadCount = useMemo(() => initialUnread + messages.reduce((delta, message) => delta + (message.is_read ? 0 : 1), 0) - initialMessages.reduce((delta, message) => delta + (message.is_read ? 0 : 1), 0), [initialUnread, messages, initialMessages]);
  const totalCount = Math.max(0, initialTotal - initialMessages.length + messages.length);
  const visibleMessages = messages.filter((item) => {
    const matchesStatus = status === "all" || (status === "unread" ? !item.is_read : item.is_read);
    const search = query.trim().toLowerCase();
    const matchesSearch = !search || [item.full_name, item.email, item.subject, item.message].some((value) => value.toLowerCase().includes(search));
    return matchesStatus && matchesSearch;
  });
  const selected = messages.find((item) => item.id === selectedId) ?? null;

  async function refreshMessages() {
    const response = await fetch("/api/admin/messages", { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error ?? "Could not refresh messages.");
    setMessages(payload.messages as ContactMessage[]);
  }

  function markRead(message: ContactMessage, isRead: boolean) {
    startTransition(async () => {
      setError(null);
      const response = await fetch(`/api/admin/messages/${message.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isRead }) });
      const payload = await response.json();
      if (!response.ok) { setError(payload.error ?? "Could not update message."); return; }
      setMessages((current) => current.map((item) => item.id === message.id ? { ...item, is_read: isRead } : item));
    });
  }

  function deleteMessage(message: ContactMessage) {
    if (!window.confirm(`Delete the message from ${message.full_name}?`)) return;
    startTransition(async () => {
      setError(null);
      const response = await fetch(`/api/admin/messages/${message.id}`, { method: "DELETE" });
      const payload = await response.json();
      if (!response.ok) { setError(payload.error ?? "Could not delete message."); return; }
      setMessages((current) => current.filter((item) => item.id !== message.id));
      setSelectedId((current) => current === message.id ? null : current);
    });
  }

  return <main className="admin-shell"><header className="admin-topbar"><Link className="brand" href="/" aria-label="Wealth Studio home"><span className="brand-mark">W<span>.</span></span><span>WEALTH<br />STUDIO</span></Link><div className="admin-user"><span>{email}</span><form action={signOut}><button className="admin-logout">Sign out</button></form></div></header>
    <div className="admin-content"><div className="admin-heading"><div><p className="eyebrow">PRIVATE INBOX</p><h1>Contact messages</h1><p>Review and manage enquiries sent through your portfolio.</p></div><Link className="admin-back" href="/">View portfolio ↗</Link></div>
      <section className="admin-stats" aria-label="Message totals"><article><span>Total messages</span><b>{totalCount}</b></article><article><span>Unread messages</span><b>{unreadCount}</b></article></section>
      {error && <p className="admin-notice" role="alert">{error}</p>}
      <section className="inbox-panel"><div className="inbox-toolbar"><label className="search-label"><span className="sr-only">Search messages</span><input type="search" placeholder="Search name, email or message" value={query} onChange={(event) => setQuery(event.target.value)} /></label><label className="filter-label"><span className="sr-only">Filter message status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All messages</option><option value="unread">Unread</option><option value="read">Read</option></select></label><button className="refresh-button" onClick={() => startTransition(async () => { try { await refreshMessages(); setError(null); } catch (cause) { setError(cause instanceof Error ? cause.message : "Refresh failed."); } })} disabled={pending}>Refresh</button></div>
        <div className="inbox-layout"><div className="message-list" aria-label="Contact message list">{visibleMessages.length === 0 ? <p className="empty-inbox">{messages.length ? "No messages match this search." : "No messages yet."}</p> : visibleMessages.map((message) => <button key={message.id} className={`message-row ${selectedId === message.id ? "selected" : ""} ${message.is_read ? "read" : "unread"}`} onClick={() => setSelectedId(message.id)}><span className="message-row-top"><b>{message.full_name}</b><time dateTime={message.created_at}>{messageDateFormatter.format(new Date(message.created_at))}</time></span><span className="message-row-subject">{message.subject}</span><span className="message-row-email">{message.email}</span><span className="message-row-status">{message.is_read ? "Read" : "Unread"}</span></button>)}</div>
          <article className="message-detail" aria-live="polite">{selected ? <><div className="detail-top"><div><p className="eyebrow">{selected.is_read ? "READ MESSAGE" : "UNREAD MESSAGE"}</p><h2>{selected.subject}</h2></div><time dateTime={selected.created_at}>{messageDateTimeFormatter.format(new Date(selected.created_at))}</time></div><p className="detail-sender"><b>{selected.full_name}</b><a href={`mailto:${selected.email}`}>{selected.email}</a></p><div className="detail-message">{selected.message}</div><div className="detail-actions"><button onClick={() => markRead(selected, !selected.is_read)} disabled={pending}>{selected.is_read ? "Mark unread" : "Mark as read"}</button><button className="delete-button" onClick={() => deleteMessage(selected)} disabled={pending}>Delete message</button></div></> : <p className="empty-inbox">Select a message to read it.</p>}</article></div>
      </section><p className="admin-footnote">Showing the latest {messages.length} messages · signed in as {email}</p>
    </div></main>;
}
