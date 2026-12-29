"use client";
import { useState } from "react";
import { Menu, Home, ShoppingBag, Share2, Bell, LogOut } from "lucide-react";
import { logout } from "../app/login/actions";

const items = [
  { href: "#top", label: "ホーム", Icon: Home },
  { href: "#products", label: "商品一覧", Icon: ShoppingBag },
  { href: "#sns", label: "SNSリンク", Icon: Share2 },
  { href: "#news", label: "お知らせ", Icon: Bell },
];

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState("ホーム");

  return (
    <aside className={open ? "sidebar" : "sidebar closed"}>
      <div className="brand">
        <button
          onClick={() => setOpen(!open)}
          aria-label="メニューを開閉"
          aria-expanded={open}
        >
          <Menu />
        </button>
        <img src="/images/avatar.jpg" alt="" className="avatar" />
        <p className="label">
          <b>ハル</b>オフィシャルサイト
        </p>
      </div>
      <nav>
        {items.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            title={label}
            className={active === label ? "active" : ""}
            onClick={() => setActive(label)}
          >
            <Icon size={22} />
            <span className="label">{label}</span>
          </a>
        ))}
        <form action={logout}>
          <button type="submit" title="ログアウト">
            <LogOut size={22} />
            <span className="label">ログアウト</span>
          </button>
        </form>
      </nav>
    </aside>
  );
}
