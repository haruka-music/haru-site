const fs = require("fs");
const sharp = require("sharp");

const dir = "public/manga";
fs.mkdirSync(`${dir}/thumbs`, { recursive: true });

async function main() {
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".jpg"))) {
    const name = file.replace(".jpg", ".webp");
    const save = (width, out) =>
      sharp(`${dir}/${file}`)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(out);
    await save(900, `${dir}/${name}`);
    await save(240, `${dir}/thumbs/${name}`);
    console.log(name);
  }
}
main();
