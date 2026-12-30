import Link from "next/link";
import "../../login/login.css";

export default function Thanks() {
  return (
    <main className="login">
      <div className="login-card">
        <div className="login-visual">
          <img src="/images/signup-thanks.jpg" alt="新規登録ありがとう！" />
        </div>
        <form>
          <Link href="/manga" className="back">
            ハルの日常漫画を見る
          </Link>
        </form>
      </div>
    </main>
  );
}
