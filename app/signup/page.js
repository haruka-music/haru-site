"use client";
import { useActionState } from "react";
import Link from "next/link";
import { signup } from "./actions";
import "../login/login.css";

export default function Signup() {
  const [state, formAction, pending] = useActionState(signup, null);

  return (
    <main className="login">
      <div className="login-card">
        <div className="login-visual">
          <img src="/images/signup-thanks.jpg" alt="新規登録ありがとう！" />
        </div>
        <form action={formAction}>
          <img src="/images/avatar.jpg" alt="" className="avatar" />
          <h1>はじめまして！</h1>
          <p>新規登録</p>

          <label htmlFor="email">メールアドレス</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />

          <label htmlFor="password">パスワード（8文字以上）</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />

          {state?.message && <p role="status">{state.message}</p>}

          <button type="submit" className="btn primary" disabled={pending}>
            {pending ? "送信中…" : "登録する"}
          </button>
          <Link href="/login" className="back">
            ログインはこちら
          </Link>
        </form>
      </div>
    </main>
  );
}
