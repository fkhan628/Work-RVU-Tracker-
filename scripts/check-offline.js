// Runs the real sw.js against stand-ins for the browser's cache and network;
// prints "ok" or what is wrong. check.js calls it with the app's folder.
// The rule that matters most: once a newer version has run, an older copy
// never opens again, because an older build can drop what a newer one wrote.
"use strict";
const fs = require("fs");
const path = require("path");
const APP = process.argv[2] || path.join(__dirname, "..");
const swSrc = fs.readFileSync(path.join(APP, "sw.js"), "utf8").replace(/\r\n/g, "\n");
const html = fs.readFileSync(path.join(APP, "index.html"), "utf8");
const listOf = name => new RegExp("var " + name + " = \\[([^\\]]*)\\]").exec(html)[1].match(/[\w-]+/g);

const HOME = "https://x.test/Work-RVU-Tracker-/", V = Number(/var ASSET_V = "(\d+)"/.exec(html)[1]);
const pageOf = v => '<script>var ASSET_V = "' + v + '";</script>';
// stores: the browser's caches by name; net(url) returns { body, status, redirected }, null (no signal) or "hang"
let full = false;
const boot = (stores, net, src) => {
  const on = {}, asked = [], timers = [], pages = [HOME + "index.html", "https://x.test/Call-Schedule-App/"];
  const res = (r) => ({ ok: (r.status || 200) < 400, status: r.status || 200, redirected: !!r.redirected, body: r.body, clone: () => res(r), text: async () => r.body });
  const store = n => stores[n] = stores[n] || new Map();
  const caches = {
    open: async n => { const m = store(n); return { match: async u => m.get(u), put: async (u, r) => { if (full) throw new Error("no space"); m.set(u, r); }, keys: async () => [...m.keys()].map(url => ({ url })), delete: async u => m.delete(u) }; },
    keys: async () => Object.keys(stores),
    delete: async n => delete stores[n]
  };
  const fetchFake = (r, o) => {
    const url = typeof r === "string" ? r : r.url;
    asked.push({ url, integrity: o && o.integrity });
    const a = net(url);
    return a === "hang" ? new Promise(() => {}) : a ? Promise.resolve(res(a)) : Promise.reject(new TypeError("no signal"));
  };
  const self = { location: { href: HOME + "sw.js" }, clients: { claim: async () => {}, matchAll: async () => pages.map(url => ({ url })) }, skipWaiting: async () => {}, addEventListener: (k, f) => { on[k] = f; } };
  require("vm").runInNewContext(src || swSrc, { self, caches, fetch: fetchFake, Response: function (b) { this.body = b; }, URL, Promise, Number, setTimeout: f => { timers.push(f); }, console });
  const fire = async (kind, ev) => {
    const waits = []; let answer;
    on[kind](Object.assign({ waitUntil: p => waits.push(p), respondWith: p => { answer = p; } }, ev));
    for (let i = 0; i < 50; i++) await null;
    timers.splice(0).forEach(f => f());
    const out = answer && await answer;
    await Promise.all(waits);
    return out;
  };
  return { self, asked, pages, fire, go: (url, mode, method) => fire("fetch", { request: { url, mode: mode || "navigate", method: method || "GET" } }) };
};
const online = v => url => ({ body: /index\.html$/.test(url) ? pageOf(v) : "live " + url });
const CACHE_NOW = "rvu-offline-" + V + "-" + /var BUILD = "(\w+)"/.exec(swSrc)[1];
const body = async p => { try { const r = await p; return r ? r.body : undefined; } catch (e) { return "failed"; } };

(async () => {
  const bad = [], want = (name, ok) => { if (!ok) bad.push(name); };
  const other = { "dsg-x": new Map([["a", 1]]), "rvu-offline-1-old": new Map([[HOME + "index.html", "old"]]) };
  let stores = Object.assign({}, other), w = boot(stores, online(V));
  await w.fire("install", {});
  const kept = [...stores[CACHE_NOW].keys()];
  want("every local script, React and the icons are kept, the page last", kept.length === 20 && kept[19] === HOME + "index.html");
  want("each download carries its hash", w.asked.length === 20 && w.asked.every(a => /^sha384-/.test(a.integrity)));
  const scripts = listOf("plain").map(n => "js%20files/" + n).concat(listOf("js").map(n => "js%20build/" + n));
  want("the script addresses are the page's own", scripts.every(n => kept.includes(HOME + n + ".js?v=" + V)));

  w = boot(stores, () => null);
  want("no signal: the page opens", await body(w.go(HOME)) === pageOf(V));
  want("no signal: with or without index.html and a query", await body(w.go(HOME + "index.html?a=1#b")) === pageOf(V));
  want("no signal: its scripts open", await body(w.go(HOME + "js%20build/app.js?v=" + V, "no-cors")) === "live " + HOME + "js%20build/app.js?v=" + V);
  const loaded = () => w.fire("message", { data: { rvuVersion: V } });
  w.pages.push(HOME);
  await loaded();
  want("older copies stay while another page of the app is open", !!stores["rvu-offline-1-old"]);
  w.pages.pop();
  await loaded();
  want("a page that has loaded clears this app's older copies only", !stores["rvu-offline-1-old"] && !!stores["dsg-x"]);
  want("other apps, other folders and sent data pass by", await w.go("https://x.test/Call-Schedule-App/") === undefined &&
    await w.go("https://x.test/Call-Schedule-App/config.js", "no-cors") === undefined && await w.go(HOME + "server/x") === undefined &&
    await w.go("https://api.test/rest", "cors") === undefined && await w.go(HOME, "navigate", "POST") === undefined);

  want("a hanging network gives way to the copy", await body(boot(stores, () => "hang").go(HOME)) === pageOf(V));
  want("a Wi-Fi sign-in page gives way to the copy", await body(boot(stores, () => ({ body: "<h1>Sign in</h1>" })).go(HOME)) === pageOf(V));
  want("an error page gives way to the copy", await body(boot(stores, () => ({ body: pageOf(V), status: 503 })).go(HOME)) === pageOf(V));
  want("with a signal the live page wins, also a rolled-back one", await body(boot(stores, online(V - 1)).go(HOME)) === pageOf(V - 1) && stores[CACHE_NOW].has(HOME + "index.html"));

  want("a newer live page opens at once", await body(boot(stores, online(V + 1)).go(HOME)) === pageOf(V + 1));
  const shut = async () => await body(boot(stores, () => null).go(HOME)) === "failed";
  want("and the older copy never opens again", await shut());
  delete stores[CACHE_NOW];
  await boot(stores, online(V)).fire("message", { data: { rvuVersion: V } });
  want("not even when it is saved after the newer one ran", stores[CACHE_NOW].has(HOME + "index.html") && await shut());

  stores = {};
  await boot(stores, online(V)).fire("message", { data: { rvuVersion: V } });
  want("a missing copy is saved again", !(await shut()));
  await boot(stores, online(V)).fire("message", { data: { rvuVersion: V + 1 } });
  want("a newer page that says so shuts the copy too", await shut());

  stores = {};
  await boot(stores, online(V)).fire("install", {});
  let calls = 0;
  const newerTab = () => { if (calls++) return null; stores["rvu-versions-run"] = new Map([[HOME + "ran/" + (V + 1), {}]]); return "hang"; };
  want("nor when another tab opens the newer one during the wait", await body(boot(stores, newerTab).go(HOME)) === "failed");

  stores = {};
  await boot(stores, online(V)).fire("install", {});
  full = true;
  want("a full phone still opens a newer live page", await body(boot(stores, online(V + 1)).go(HOME)) === pageOf(V + 1));
  full = false;
  want("and drops the copy it could not mark as old", await shut());

  stores = {};
  const partly = boot(stores, url => /app\.js/.test(url) ? null : online(V)(url));
  want("one failed file: not installed, and nothing half-saved opens", await partly.fire("install", {}).then(() => false, () => true) &&
    !stores[CACHE_NOW].has(HOME + "index.html"));
  stores = {};
  await boot(stores, url => /unpkg/.test(url) ? null : online(V)(url)).fire("install", {});
  want("unpkg down: React comes from the mirror under its own address", /jsdelivr/.test((stores[CACHE_NOW].get("https://unpkg.com/react@18.3.1/umd/react.production.min.js") || {}).body));

  const next = swSrc.replace("var VERSION = " + V + ";", "var VERSION = " + (V + 1) + ";").split("?v=" + V).join("?v=" + (V + 1));
  const nw = boot(stores, online(V + 1), next);
  await nw.fire("install", {});
  await boot(stores, online(V)).fire("message", { data: { rvuVersion: V } });
  want("an older worker never clears a newer copy", Object.keys(stores).filter(n => /^rvu-offline-/.test(n)).length === 2);
  await nw.go(HOME);
  want("a page still loading gets its own version's scripts", /v=\d+$/.test(await body(nw.go(HOME + "js%20build/log.js?v=" + V, "no-cors"))) &&
    !nw.asked.some(a => a.url === HOME + "js%20build/log.js?v=" + V));
  console.log(bad.length ? bad.join("; ") : "ok");
})().catch(e => { console.log("threw: " + (e && e.stack)); });
