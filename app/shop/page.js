"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import goods, { yen } from "./goods";
import { loadCart, saveCart } from "./cart";
import Quantity from "./Quantity";
import "./shop.css";

export default function Shop() {
  const router = useRouter();
  const [cart, setCart] = useState({});
  useEffect(() => setCart(loadCart()), []);

  function change(id, n) {
    const next = { ...cart, [id]: n };
    setCart(next);
    saveCart(next);
  }

  const total = goods.reduce((sum, g) => sum + (g.soldOut ? 0 : g.price * (cart[g.id] || 0)), 0);

  return (
    <main className="shop">
      <Link href="/" className="btn">← ホームに戻る</Link>
      <h1>商品一覧</h1>
      <div className="goods">
        {goods.map((g) => (
          <section key={g.id} id={g.id} className={g.soldOut ? "item sold" : "item"}>
            <img src={g.img} alt={g.name} />
            <h2>{g.name}</h2>
            <p>{yen(g.price)}</p>
            {g.soldOut ? (
              <b>SOLD OUT</b>
            ) : (
              <>
                <Quantity name={g.name} value={cart[g.id] || 0} onChange={(n) => change(g.id, n)} />
                <p>小計 {yen(g.price * (cart[g.id] || 0))}</p>
              </>
            )}
          </section>
        ))}
      </div>
      <div className="bar">
        <strong>合計 {yen(total)}</strong>
        <button className="buy" disabled={total === 0} onClick={() => router.push("/shop/checkout")}>
          購入する
        </button>
      </div>
    </main>
  );
}
