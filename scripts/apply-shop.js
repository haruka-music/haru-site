// ホーム画面と左メニューを商品一覧につなぐ（1回だけ実行）
const fs = require("fs");
const page = "app/page.js";
const side = "components/Sidebar.js";
let p = fs.readFileSync(page, "utf8");
let s = fs.readFileSync(side, "utf8");
const grid = /<div className="products">[\s\S]*?<\/div>/;
const imp = /import Sidebar from ["']\.\.\/components\/Sidebar["'];/;

if (p.includes("<FeaturedProducts />")) { console.log("適用済みです"); process.exit(); }
if (!grid.test(p) || !imp.test(p) || !s.includes('href: "#products"')) {
  console.log("書き換える場所が見つかりません。何も変更していません。");
  process.exit(1);
}
p = p.replace(grid, "<FeaturedProducts />")
  .replace(imp, '$&\nimport FeaturedProducts from "../components/FeaturedProducts";')
  .replace(/const products = \[[\s\S]*?\];\n/, "")
  .replace(/href="#products"/g, 'href="/shop"');
fs.writeFileSync(page, p);
fs.writeFileSync(side, s.replace('href: "#products"', 'href: "/shop"'));
fs.appendFileSync("app/globals.css", `
.product-link { display: block; transition: .15s; }
.product-link:hover { transform: translateY(-4px); filter: brightness(1.05); }
.sold-out { opacity: .5; }
`);
console.log("完了");
