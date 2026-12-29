"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PawPrint, Eye, EyeOff } from "lucide-react";
import "./login.css";

export default function Login() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // 仮の処理：認証はしていません。ここに実際の認証を入れてください
    router.push("/");
  }

  return (
    <main className="login">
      <div className="login-card">
        <div className="login-visual">
          <img src="/images/hero.jpg" alt="商店街でおつかいをするハル" />
        </div>
        <form onSubmit={handleSubmit}>
          <img src="/images/avatar.jpg" alt="" className="avatar" />
          <h1>おかえりなさい！</h1>
          <p>ハル オフィシャルサイトにログイン</p>

          <label htmlFor="email">メールアドレス</label>
          <input id="email" type="email" autoComplete="email" required />

          <label htmlFor="password">パスワード</label>
          <div className="password">
            <input id="password" type={show ? "text" : "password"} autoComplete="current-password" required />
            <button type="button" onClick={() => setShow(!show)}
                    aria-label={show ? "パスワードを隠す" : "パスワードを表示"}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button type="submit" className="btn primary">ログイン</button>
          <Link href="/" className="back">ホームに戻る</Link>
        </form>
      </div>
      <PawPrint className="paw left" />
      <PawPrint className="paw right" />
    </main>
  );
}
