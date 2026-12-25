// Fails when a script changed since <base> and ASSET_V in index.html did not go up.
// Phones keep a script for as long as its ?v= stays the same, so without a new number one
// can run old and new files side by side. Usage: node scripts/check-version.js <base commit>
"use strict";
const { execFileSync } = require("child_process");
const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 26 });

const base = process.argv[2] || "";
if (!base) { console.error("Usage: node scripts/check-version.js <base commit>"); process.exit(2); }
if (/^0+$/.test(base)) { console.log("Nothing to compare with (a new branch)."); process.exit(0); }

const versionAt = (commit) => {
  const m = /var ASSET_V = "(\d+)"/.exec(git("show", commit + ":index.html"));
  if (!m) throw new Error("No ASSET_V in index.html at " + commit);
  return Number(m[1]);
};
const changed = git("diff", "--name-only", "-z", base, "HEAD", "--", "js files", "js build").split("\0").filter(Boolean);
const before = versionAt(base), now = versionAt("HEAD");

if (changed.length && now <= before) {
  console.error("FAIL  these scripts changed, but ASSET_V is " + now + " (it was " + before + "). Raise it in index.html:");
  changed.forEach((f) => console.error("  " + f));
  process.exit(1);
}
console.log("PASS  " + (changed.length ? changed.length + " changed script(s), ASSET_V " + before + " to " + now : "no script changed (ASSET_V " + now + ")"));
