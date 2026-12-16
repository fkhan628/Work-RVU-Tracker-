"use strict";

// These sources are also served to older cached pages that still compile JSX.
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

module.exports = { output, compile };

if (require.main === module) {
  const files = compile();
  fs.mkdirSync(output, { recursive: true });
  for (const [filename, bytes] of files) fs.writeFileSync(path.join(output, filename), bytes);
  console.log("Built " + files.size + " scripts in js build with Babel " + Babel.version);
}
