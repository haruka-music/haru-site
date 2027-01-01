"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import comics from "./list";
import "./manga.css";

export default function Manga() {
  const [index, setIndex] = useState(0);
  const comic = comics[index];
  const last = comics.length - 1;

  function show(i) {
    setIndex(Math.min(Math.max(i, 0), last));
    window.scrollTo({ top: 0 });
  }

  // 左右の矢印キーでも移動できる
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, last));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last]);

  return (
    <main className="manga">
      <Link href="/" className="btn">
        ← ホームに戻る
      </Link>
      <h1>ハルの日常漫画</h1>
      <h2>
        第{index + 1}話 {comic.title}
      </h2>

      <img className="page" src={comic.src} alt={`${comic.title}の4コマ漫画`} />

      <div className="pager">
        <button
          className="btn"
          onClick={() => show(index - 1)}
          disabled={index === 0}
        >
          前の話
        </button>
        <span>
          {index + 1} / {comics.length}
        </span>
        <button
          className="btn primary"
          onClick={() => show(index + 1)}
          disabled={index === last}
        >
          次の話
        </button>
      </div>

      <div className="thumbs">
        {comics.map((c, i) => (
          <button
            key={c.src}
            onClick={() => show(i)}
            aria-current={i === index}
          >
            <img
              src={c.src.replace("/manga/", "/manga/thumbs/")}
              alt=""
              loading="lazy"
            />
            {c.title}
          </button>
        ))}
      </div>
    </main>
  );
}
