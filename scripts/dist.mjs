// Cuts the downloadable editions into dist/:
//
// - tabula-rasa-lite.zip: the whole system (engine, kits, demo
//   board, scripts) without the design library. About 10 MB. It
//   runs exactly as the full repo does; boards carry copies of
//   everything they use, and nothing loads from the library at
//   runtime. A short library/README.md inside explains what the
//   library is and where to get it.
// - tabula-rasa-library.zip: the design library on its own, for
//   adding to a lite edition or taking pieces from.
//
// No dependencies: the ZIP writer below is stored and deflated
// entries with CRC32, written directly. Run: npm run dist
import { readdir, readFile, stat, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { deflateRawSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const outDir = join(root, "dist");

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function dosTime(date) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

function zipBuffer(entries) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, "utf8");
    const data = e.data;
    const packed = deflateRawSync(data, { level: 6 });
    const method = packed.length < data.length ? 8 : 0;
    const body = method === 8 ? packed : data;
    const crc = crc32(data);
    const { time, day } = dosTime(e.mtime || new Date());
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(day, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    chunks.push(local, name, body);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(method, 10);
    cen.writeUInt16LE(time, 12);
    cen.writeUInt16LE(day, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(body.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(name.length, 28);
    cen.writeUInt32LE((0o100644 << 16) >>> 0, 38);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, name);
    offset += 30 + name.length + body.length;
  }
  const centralSize = central.reduce((n, b) => n + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, ...central, end]);
}

async function walk(dir, base, skip) {
  const out = [];
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    const rel = relative(base, full).split(sep).join("/");
    if (skip(rel)) continue;
    const st = await stat(full);
    if (st.isDirectory()) out.push(...(await walk(full, base, skip)));
    else out.push({ name: rel, file: full, mtime: st.mtime });
  }
  return out;
}

async function load(entries) {
  for (const e of entries) e.data = await readFile(e.file);
  return entries;
}

const LIBRARY_NOTE = `# The design library (not included in the lite edition)

Tabula Rasa runs without this folder. Boards carry copies of
everything they use, so nothing loads from here at runtime.

The library is the optional extra: a shelf of finished templates
(presentations, website pages, magazine frames and more) that an
agent assembles from by default, under the floor, not ceiling
rule in the kits. To add it, download tabula-rasa-library.zip
from the same place you got this edition and unzip it here, so
this folder holds INDEX files and template folders, or take the
library folder from the GitHub repository:
https://github.com/andykylim/tabula-rasa
`;

const skipTop = (rel) => rel === ".git" || rel.startsWith(".git/") || rel === "dist" || rel.startsWith("dist/");
const liteEntries = await load(await walk(root, root, (rel) => skipTop(rel) || rel === "library" || rel.startsWith("library/")));
liteEntries.push({ name: "library/README.md", data: Buffer.from(LIBRARY_NOTE), mtime: new Date() });
const libraryEntries = await load(await walk(join(root, "library"), root, () => false));

await mkdir(outDir, { recursive: true });
const lite = zipBuffer(liteEntries);
const library = zipBuffer(libraryEntries);
await writeFile(join(outDir, "tabula-rasa-lite.zip"), lite);
await writeFile(join(outDir, "tabula-rasa-library.zip"), library);
const mb = (n) => (n / 1048576).toFixed(1) + " MB";
console.log(`dist/tabula-rasa-lite.zip: ${liteEntries.length} files, ${mb(lite.length)} (design library not included)`);
console.log(`dist/tabula-rasa-library.zip: ${libraryEntries.length} files, ${mb(library.length)}`);
if (!existsSync(join(root, ".git"))) console.log("Note: run inside the repository so the editions carry the full tree.");
