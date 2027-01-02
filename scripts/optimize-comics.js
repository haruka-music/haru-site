const fs = require("fs");
const sharp = require("sharp");

const root = "public/manga";
const resize = (input, width) =>
  sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 });

async function main() {
  for (const vol of fs.readdirSync(root).filter((d) => d.startsWith("vol-"))) {
    const dir = `${root}/${vol}`;
    fs.mkdirSync(`${dir}/thumbs`, { recursive: true });
    for (const file of fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
      const path = `${dir}/${file}`;
      const name = file.replace(/\.\w+$/, ".webp");
      const data = fs.readFileSync(path);
      // 未変換の画像と、大きすぎる画像は軽くする
      if (!file.endsWith(".webp") || data.length > 400000) {
        await resize(data, 900).toFile(`${dir}/${name}`);
        if (file !== name) fs.unlinkSync(path);
      }
      await resize(`${dir}/${name}`, 240).toFile(`${dir}/thumbs/${name}`);
    }
    console.log(vol, "完了");
  }
}
main();
