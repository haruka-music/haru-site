"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import goods, { yen } from "../goods";
import { loadCart, saveCart } from "../cart";
import Quantity from "../Quantity";
import "../shop.css";

export default function Checkout() {
  const [cart, setCart] = useState({});
  const [skip, setSkip] = useState({}); // チェックを外した商品
  const [message, setMessage] = useState("");
  useEffect(() => setCart(loadCart()), []);

  function change(id, n) {
    const next = { ...cart, [id]: n };
    setCart(next);
    saveCart(next);
    setMessage("");
  }

  const items = goods.filter((g) => !g.soldOut && cart[g.id] > 0);
  const chosen = items.filter((g) => !skip[g.id]);
  const count = chosen.reduce((sum, g) => sum + cart[g.id], 0);
  const total = chosen.reduce((sum, g) => sum + g.price * cart[g.id], 0);

  return (
    <main className="shop">
      <Link href="/shop" className="btn">← 商品一覧に戻る</Link>
      <h1>ご注文の確認</h1>
      {items.length === 0 && <p>商品が選ばれていません。</p>}
      {items.map((g) => (
        <div key={g.id} className="row">
          <input type="checkbox" checked={!skip[g.id]} aria-label={`${g.name}を購入する`}
                 onChange={() => { setSkip({ ...skip, [g.id]: !skip[g.id] }); setMessage(""); }} />
          <img src={g.img} alt="" />
          <span>{g.name}<br />{yen(g.price)}</span>
          <Quantity name={g.name} value={cart[g.id]} onChange={(n) => change(g.id, n)} />
          <b>{yen(g.price * cart[g.id])}</b>
        </div>
      ))}
      <div className="bar">
        <strong>{count}点　合計 {yen(total)}</strong>
        <button className="buy" disabled={count === 0}
                onClick={() => setMessage("決済機能は準備中です。まだ注文は送られていません。")}>
          注文を確定する
        </button>
      </div>
      {message && <p role="status">{message}</p>}
    </main>
  );
}
