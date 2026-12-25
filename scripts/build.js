"use strict";

// These sources are also served to older cached pages that still compile JSX.
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const Babel = require("@babel/standalone/babel.min.js");
const root = path.join(__dirname, "..");
const app = fs.existsSync(path.join(root, "RVU App Split")) ? path.join(root, "RVU App Split") : root;
const output = path.join(app, "js build");
const names = ["dashboard", "log", "analytics", "history", "compare", "acute", "callpay", "settings", "directorships", "app"];

function compile() {
  if (Babel.version !== "7.26.10") throw new Error("Expected Babel standalone 7.26.10, got " + Babel.version);
  const files = new Map();
  for (const name of names) {
    const filename = name + ".js";
    const source = fs.readFileSync(path.join(app, "js files", filename), "utf8").replace(/\r\n/g, "\n");
    // Babel 7.26.10 script-tag defaults, except for the inline source map.
    const result = Babel.transform(source, {
      filename,
      sourceFileName: filename,
      presets: ["react", "env"],
      plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
      sourceMaps: false
    });
    files.set(filename, Buffer.from(result.code + "\n", "utf8"));
  }
  return files;
}

// sw.js with the list of files it keeps for offline use, their hashes and the
// version they belong to. index.html decides the list. Text is hashed with LF
// line ends, as GitHub Pages serves it. `compiled` is what compile() returned.
function offline(compiled) {
  const text = (name) => Buffer.from(fs.readFileSync(path.join(app, name), "utf8").replace(/\r\n/g, "\n"), "utf8");
  const sri = (bytes) => "sha384-" + crypto.createHash("sha384").update(bytes).digest("base64");
  const html = text("index.html").toString("utf8");
  const version = /var ASSET_V = "(\d+)"/.exec(html)[1];
  const plain = /var plain = \[([^\]]*)\]/.exec(html)[1].match(/[\w-]+/g);
  const cdn = [...html.matchAll(/<script crossorigin="anonymous" integrity="([^"]+)" src="(https:\/\/unpkg\.com\/[^"]+)"><\/script>/g)];
  const files = cdn.map((m) => ({ url: m[2], sri: m[1] }))
    .concat(plain.map((n) => ({ url: "js%20files/" + n + ".js?v=" + version, sri: sri(text("js files/" + n + ".js")) })))
    .concat([...compiled].map(([n, bytes]) => ({ url: "js%20build/" + n + "?v=" + version, sri: sri(bytes) })))
    .concat([{ url: "manifest.json", sri: sri(text("manifest.json")) }])
    .concat(["icon-192.png", "icon-512.png"].map((n) => ({ url: n, sri: sri(fs.readFileSync(path.join(app, n))) })));
  const index = { url: "index.html", sri: sri(Buffer.from(html, "utf8")) };
  const build = crypto.createHash("sha256").update(JSON.stringify([files, index])).digest("hex").slice(0, 8);
  const block = "var VERSION = " + version + ";\nvar BUILD = \"" + build + "\";\nvar INDEX = " + JSON.stringify(index) +
    ";\nvar FILES = [\n" + files.map((f) => "  " + JSON.stringify(f)).join(",\n") + "\n];\n";
  const worker = text("sw.js").toString("utf8");
  const parts = /^([\s\S]*\/\/ BUILT by [^\n]*\n)[\s\S]*?(\/\/ END BUILT\n[\s\S]*)$/.exec(worker);
  if (!parts) throw new Error("sw.js has lost its BUILT / END BUILT lines");
  return Buffer.from(parts[1] + block + parts[2], "utf8");
}

module.exports = { output, compile, offline };

if (require.main === module) {
  const files = compile();
  fs.mkdirSync(output, { recursive: true });
  for (const [filename, bytes] of files) fs.writeFileSync(path.join(output, filename), bytes);
  fs.writeFileSync(path.join(app, "sw.js"), offline(files));
  console.log("Built " + files.size + " scripts in js build, and sw.js, with Babel " + Babel.version);
}
