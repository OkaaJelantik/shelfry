// PROTOTYPE build: regenerates single.html (one file, no module, no cache) from index.html + css + proto.js
// run: node prototype/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(dir, f), "utf8");

const html = read("index.html");
const css = ["tokens.css", "ui.css", "variants.css"].map(read).join("\n");
const js = read("proto.js");

const out = html
  .replace(/<link rel="stylesheet"[^>]*>\n?/g, "")
  .replace("</head>", `<style>\n${css}\n</style>\n</head>`)
  .replace(/<script src="proto\.js[^"]*"><\/script>/, `<script>\n${js}\n</script>`);

if (out.includes('src="proto.js"') || out.includes('rel="stylesheet"')) {
  throw new Error("build failed: external refs still present");
}
writeFileSync(join(dir, "single.html"), out);
console.log("wrote prototype/single.html", out.length, "bytes");
