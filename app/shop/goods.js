// 新しいグッズは1行追加します。id は必ず別の名前にします（例：sticker-v2）
const goods = [
  {
    id: "plush-v1",
    name: "ハル ぬいぐるみ",
    price: 2600,
    img: "/images/plush.jpg",
    soldOut: true,
  },
  {
    id: "sticker-v1",
    name: "第一弾 シール",
    price: 200,
    img: "/images/goods/sticker-v1.jpg",
  },
  {
    id: "stand-v1",
    name: "第一弾 クリアスタンド",
    price: 1000,
    img: "/images/goods/stand-v1.jpg",
  },
  {
    id: "tote-v1",
    name: "おつかい トートバッグ",
    price: 2000,
    img: "/images/tote.jpg",
  },
  {
    id: "sticker-v2",
    name: "第二弾 シール",
    price: 200,
    img: "/images/goods/sticker-v2.jpg",
  },
  {
    id: "sticker-v3",
    name: "第三弾 シール",
    price: 200,
    img: "/images/goods/sticker-v3.jpg",
  },
];

export const yen = (n) => `${n.toLocaleString("ja-JP")}円`;
export default goods;
