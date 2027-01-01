const fs = require("fs");
const sharp = require("sharp");

const root = "public/manga";

async function main() {
  for (const vol of fs.readdirSync(root).filter((d) => d.startsWith("vol-"))) {
    const dir = `${root}/${vol}`;
    fs.mkdirSync(`${dir}/thumbs`, { recursive: true });
    for (const file of fs.readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f))) {
      const name = file.replace(/\.jpe?g$/i, ".webp");
      const save = (width, out) =>
        sharp(`${dir}/${file}`)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(out);
      await save(900, `${dir}/${name}`);
      await save(240, `${dir}/thumbs/${name}`);
      fs.unlinkSync(`${dir}/${file}`); // 変換できた元画像は削除
      console.log(vol, name);
    }
  }
}
main();
