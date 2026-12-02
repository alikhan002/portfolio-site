// Copies a folder of work images (one sub-folder per category, PNG files named "Title — Note.png")
// into public/work and writes app/work.json. Run from this folder: node import-work.mjs "<source folder>"
// public/work is rebuilt from scratch each run.
import { readdirSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, extname, basename } from "node:path";

const src = process.argv[2];
if (!src) throw new Error('usage: node import-work.mjs "<source folder>"');
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const size = (f) => { const b = readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }; // width and height sit in the PNG header

// files whose names say nothing (screenshots): give them a title and note here, keyed by part of the file name
const rename = {
  "001528": ["Real Estate Properties", "Trifold brochure, outside"], "001611": ["Real Estate Properties", "Trifold brochure, inside"],
  "001858": ["Prism Consulting", "Trifold brochure, inside"], "001935": ["Prism Consulting", "Trifold brochure, outside"],
};

rmSync("public/work", { recursive: true, force: true });
const out = {};
for (const dir of readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const key = slug(dir.name);
  mkdirSync(join("public/work", key), { recursive: true });
  out[key] = readdirSync(join(src, dir.name)).filter((f) => extname(f).toLowerCase() === ".png").map((f) => {
    const name = basename(f, extname(f)), cut = name.indexOf(" — "), file = slug(name) + ".png";
    let title = cut < 0 ? name : name.slice(0, cut), note = cut < 0 ? "" : name.slice(cut + 3).replace(/^Concept /, "Concept: ");
    if (title === "Flyer") [title, note] = [note, title];
    for (const [part, named] of Object.entries(rename)) if (name.includes(part)) [title, note] = named;
    copyFileSync(join(src, dir.name, f), join("public/work", key, file));
    const [w, h] = size(join(src, dir.name, f));
    return { src: `/work/${key}/${file}`, title, note, w, h };
  });
}
writeFileSync("app/work.json", JSON.stringify(out, null, 1) + "\n");
console.log(Object.entries(out).map(([k, v]) => `${k}: ${v.length}`).join(", "));
