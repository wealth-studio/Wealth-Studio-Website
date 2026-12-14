"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = { error: null };

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialState);
  return <form className="admin-login-form" action={action}>
    <label>Email address<input type="email" name="email" autoComplete="username" required maxLength={254} /></label>
    <label>Password<input type="password" name="password" autoComplete="current-password" required maxLength={256} /></label>
    {state.error && <p className="admin-error" role="alert">{state.error}</p>}
    <button className="button button-dark" disabled={pending}>{pending ? "Signing in…" : "Sign in"}<span>↗</span></button>
  </form>;
}
