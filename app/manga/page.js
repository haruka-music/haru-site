"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import comics from "./list";
import "./manga.css";

const SIZE = 50;
const NUMBERS = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

export default function Manga() {
  const [index, setIndex] = useState(0);
  const comic = comics[index];
  const last = comics.length - 1;
  const volume = Math.floor(index / SIZE);
  const start = volume * SIZE;
  const volumeCount = Math.max(2, Math.ceil(comics.length / SIZE));

  function show(i) {
    setIndex(Math.min(Math.max(i, 0), last));
    window.scrollTo({ top: 0 });
  }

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

      <div className="volumes">
        {Array.from({ length: volumeCount }, (_, v) => {
          const label = `第${NUMBERS[v] ?? v + 1}弾 ${v * SIZE + 1}話〜${(v + 1) * SIZE}話`;
          const empty = v * SIZE >= comics.length;
          return (
            <button
              key={v}
              className="folder"
              onClick={() => show(v * SIZE)}
              disabled={empty}
              aria-current={v === volume}
            >
              {v < 2 && <img src={`/images/folder-${v + 1}.webp`} alt="" />}
              <span>
                {label}
                {empty && "（準備中）"}
              </span>
            </button>
          );
        })}
      </div>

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
        {comics.slice(start, start + SIZE).map((c, i) => (
          <button
            key={c.src}
            onClick={() => show(start + i)}
            aria-current={start + i === index}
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
