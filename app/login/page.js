"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { PawPrint, Eye, EyeOff } from "lucide-react";
import { login } from "./actions";
import "./login.css";

export default function Login() {
  const [show, setShow] = useState(false);
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <main className="login">
      <div className="login-card">
        <div className="login-visual">
          <img
            src="/images/login-welcome.jpg"
            alt="ハル オフィシャルサイトにようこそ！"
          />
        </div>
        <form action={formAction}>
          <img src="/images/avatar.jpg" alt="" className="avatar" />
          <h1>おかえりなさい！</h1>
          <p>ハル オフィシャルサイトにログイン</p>

          <label htmlFor="email">メールアドレス</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />

          <label htmlFor="password">パスワード</label>
          <div className="password">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "パスワードを隠す" : "パスワードを表示"}
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {state?.message && <p role="alert">{state.message}</p>}

          <button type="submit" className="btn primary" disabled={pending}>
            {pending ? "確認中…" : "ログイン"}
          </button>
          <Link href="/signup" className="btn signup">
            新規登録だよ
          </Link>
        </form>
      </div>
      <PawPrint className="paw left" />
      <PawPrint className="paw right" />
    </main>
  );
}
