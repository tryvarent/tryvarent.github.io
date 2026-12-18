// Produce one self-contained HTML entry for static hosts that serve the repository root.
// The original React/TypeScript sources and development entry remain editable.
import { readFile, writeFile, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
const out = resolve("dist/app.html");
let html = await readFile(out, "utf8");
const logo = "data:image/webp;base64," + (await readFile("public/varent-logo.webp")).toString("base64");
const source = (url) => readFile(resolve(dirname(out), url), "utf8");
const js = html.match(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/);
const css = html.match(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/);
if (!js || !css) throw Error("Missing expected Vite JS/CSS entry");
const module = (await source(js[1])).replaceAll("./varent-logo.webp", logo).replace(/<\/script/gi, "<\\/script");
const styles = (await source(css[1])).replace(/<\/style/gi, "<\\/style");
html = html.replace(js[0], () => '<script type="module">\n' + module + '\n</script>')
           .replace(css[0], () => '<style>\n' + styles + '\n</style>')
           .replaceAll("./varent-logo.webp", logo);
if (/<script\b[^>]*\bsrc=/.test(html) || /<link\b[^>]*\brel="stylesheet"/.test(html)) {
  throw Error("Unexpected external entry asset");
}
await writeFile("dist/index.html", html);
await writeFile("index.html", html);
await rm(out);
await rm("dist/assets", { recursive: true, force: true });
await rm("dist/varent-logo.webp", { force: true });
console.log("Self-contained public index.html:", Buffer.byteLength(html), "bytes");
