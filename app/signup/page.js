"use client";
import { useState } from "react";
import Link from "next/link";
import "../login/login.css";

export default function Signup() {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // 画面の再読み込みを止める
    setMessage("登録機能は準備中です。");
  }

  return (
    <main className="login">
      <div className="login-card">
        <div className="login-visual">
          <img src="/images/signup-thanks.jpg" alt="新規登録ありがとう！" />
        </div>
        <form onSubmit={handleSubmit}>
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

          {message && <p role="status">{message}</p>}

          <button type="submit" className="btn primary">
            登録する
          </button>
          <Link href="/login" className="back">
            ログインはこちら
          </Link>
        </form>
      </div>
    </main>
  );
}
