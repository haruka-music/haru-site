import { Search, Bell, ShoppingBag, Share2, ChevronRight, PawPrint } from "lucide-react";
import Sidebar from "../components/Sidebar";

const news = [
  { date: "2026.12.29", title: "「ハルのおつかいグッズ」新作登場！" },
  { date: "2026.12.25", title: "冬のミニ漫画＆おまけイラスト公開中！" },
];
const products = [
  { img: "plush", name: "ハル ぬいぐるみ" },
  { img: "stand", name: "アクリルスタンド" },
  { img: "tote", name: "おつかい トートバッグ" },
];
// href は実際のURLに差し替えてください
const sns = [
  { name: "YouTube", mark: "▶", color: "#e62117", href: "#" },
  { name: "X (Twitter)", mark: "𝕏", color: "#000", href: "#" },
  { name: "Instagram", mark: "◎", color: "#c13584", href: "#" },
  { name: "公式ファンクラブ", mark: "FC", color: "#6f97bd", href: "#" },
];

export default function Page() {
  return (
    <div className="layout" id="top">
      <Sidebar />
      <main>
        <header>
          <h1>HARU OFFICIAL HOMEPAGE</h1>
          <label className="search">
            <Search size={18} />
            <input type="search" placeholder="サイト内検索" aria-label="サイト内検索" />
          </label>
          <img src="/images/avatar.jpg" alt="マイページ" className="avatar" />
        </header>

        <section className="hero">
          <img src="/images/hero.jpg" alt="商店街でおつかいをするハル" />
          <div className="hero-text">
            <h2>ようこそ！<br />ハルのホームページへ</h2>
            <p>今日もおつかい、がんばるぞー！</p>
            <a href="/manga" className="btn primary">ハルの日常漫画を見る</a>
            <a href="#products" className="btn">グッズをチェック</a>
          </div>
        </section>

        <div className="content">
          <PawPrint className="paw left" />
          <PawPrint className="paw right" />

          <section className="card" id="news">
            <h3><Bell size={20} />お知らせ (News)</h3>
            <ul>
              {news.map((n) => (
                <li key={n.date}><time>{n.date}</time><p>{n.title}</p></li>
              ))}
            </ul>
            <a href="#" className="more">もっと見る <ChevronRight size={16} /></a>
          </section>

          <section className="card" id="products">
            <h3><ShoppingBag size={20} />おすすめ商品 (Featured Products)</h3>
            <div className="products">
              {products.map((p) => (
                <figure key={p.img}>
                  <img src={`/images/${p.img}.jpg`} alt={p.name} />
                  <figcaption>{p.name}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="card wide" id="sns">
            <h3><Share2 size={20} />SNSリンク</h3>
            <div className="sns">
              {sns.map((s) => (
                <a key={s.name} href={s.href}>
                  <i style={{ background: s.color }}>{s.mark}</i>{s.name}
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
