import Link from "next/link";

const featured = [
  { id: "plush-v1", img: "plush", name: "ハル ぬいぐるみ", soldOut: true },
  { id: "stand-v1", img: "stand", name: "アクリルスタンド" },
  { id: "tote-v1", img: "tote", name: "おつかい トートバッグ" },
];

export default function FeaturedProducts() {
  return (
    <div className="products">
      {featured.map((p) => {
        const card = (
          <figure>
            <img src={`/images/${p.img}.jpg`} alt={p.name} />
            <figcaption>{p.name}{p.soldOut && <><br />SOLD OUT</>}</figcaption>
          </figure>
        );
        return p.soldOut ? (
          <div key={p.id} className="sold-out">{card}</div>
        ) : (
          <Link key={p.id} href={`/shop#${p.id}`} className="product-link">{card}</Link>
        );
      })}
    </div>
  );
}
