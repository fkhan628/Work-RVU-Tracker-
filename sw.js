// RVU Tracker: opens the app without a signal.
//
// Keeps one complete copy of the app's own files, all of one version, each
// checked against its hash before it is kept. It never sees or stores the
// user's data: cases live in localStorage, which no service worker can read.
//
//   With a signal     the page comes from the network, as before, so an update
//                     arrives on the first launch after a deploy.
//   Without one, or   the saved page opens, with the scripts saved beside it.
//   after WAIT_MS
//
// NEVER an older version over newer data. An older build can drop what a newer
// one wrote (CLAUDE.md "Deploy rules"), so every version that runs is noted for
// good (SEEN), and a copy older than the newest one noted never opens, however
// late it was saved. Until the newer one is saved, the app needs a signal, as
// it always did.
//
// Other apps share this web address. This file handles only its own folder and
// deletes only caches whose names start with PREFIX (SEEN's does not).
"use strict";

// BUILT by npm run build from index.html and the files it loads. Do not edit.
var VERSION = 135;
var BUILD = "e4ae8056";
var INDEX = {"url":"index.html","sri":"sha384-h4EjwBUj9EX0tT5g6qGCcJwi4n9KAFEx16Pz9QuikWtUib8Unsx7nCVKuGvCeTbB"};
var FILES = [
  {"url":"https://unpkg.com/react@18.3.1/umd/react.production.min.js","sri":"sha384-DGyLxAyjq0f9SPpVevD6IgztCFlnMF6oW/XQGmfe+IsZ8TqEiDrcHkMLKI6fiB/Z"},
  {"url":"https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js","sri":"sha384-gTGxhz21lVGYNMcdJOyq01Edg0jhn/c22nsx0kyqP0TxaV5WVdsSH1fSDUf5YJj1"},
  {"url":"js%20files/crypto.js?v=135","sri":"sha384-d52B3VO5tb+ES/GWdjn23qazba06AVZDVZ4dhcHW+snoG76cmHFFPPBXPNuPdtMs"},
  {"url":"js%20files/cpt-data.js?v=135","sri":"sha384-hBk3HoRhl7pE9v7nzcw9O5qwg8E2jp/LJqXkWcmi8c6PQRySB3/fikMalrvXr3pY"},
  {"url":"js%20files/utils.js?v=135","sri":"sha384-ACHRscbnMMrBgSVwCyHmi7YcydTqkYqeTGKfItAM6H/VPL6C4FviWqzznQppgVt0"},
  {"url":"js%20files/styles.js?v=135","sri":"sha384-zgtwkp73+ZSGjHvsvkVBPahfH4z9OnMYYACW6tEXE7kO8dZXu4VkbH6F8eyqYYFs"},
  {"url":"js%20build/dashboard.js?v=135","sri":"sha384-RGbSf0fzwYAqmqLyB654UeB5ISXofWMTyLkN9UkmDI/yyonjhZ600/t4qpFNinVa"},
  {"url":"js%20build/log.js?v=135","sri":"sha384-Q9oltyVo+QT/nWpMGQKAD3SvJnmUFQTkv7+HRJwXIoPTo7uh70FHzxhHg6TIab69"},
  {"url":"js%20build/analytics.js?v=135","sri":"sha384-psoCgdXsgG/tx14eN+TEd44CS06h/kNhEhvStriaZnkxOpBMa02/cULsuhgRPFrF"},
  {"url":"js%20build/history.js?v=135","sri":"sha384-qvA84BMKc94kT1PlBScMue244ieiMh2JGUdLrpDvOtDQxKDD+rqrYEQnNtmeBG0+"},
  {"url":"js%20build/compare.js?v=135","sri":"sha384-p+Kr+gpPRwoOOP8rFOSbfNGfwyPK+lB/2OiUHr6FN794EOgPrBQe2RRAbIkT7m3P"},
  {"url":"js%20build/acute.js?v=135","sri":"sha384-1zylPVhJ6UwBnoCGsnszCNTnzI00ZJX/uRr0Bg/dnuNeawTuC38hxt9tDlW027XE"},
  {"url":"js%20build/callpay.js?v=135","sri":"sha384-NAJ3FXQvLTm/J3RysrbxpFgWCofvVFRM9NQ4zjLgT554Ktq2CRjhQoVZUXEeTjgB"},
  {"url":"js%20build/settings.js?v=135","sri":"sha384-YiUneculxoprB0G/UryoQu6DcFmYKinM9PgMhwonAG47GKne12KYKuO1E9DkzWzW"},
  {"url":"js%20build/directorships.js?v=135","sri":"sha384-VRFQdRs45uH4ZfxabCEmmZPw0eJA+G6RjjdPc15ZcIz/W3DMrpVQVQAIUtzcE4RG"},
  {"url":"js%20build/app.js?v=135","sri":"sha384-iX3g0JMuS/j0rtHsgaXORTmuhCK5l2uSPfsUOUl9Bch2lku2R0GtKlabqYeeGzec"},
  {"url":"manifest.json","sri":"sha384-BzgxQ2v/TsrfgN13yRsD1qYaSq08SI1mxl/IiKaLyRy2/p9QTxYdGecdsCKI37y+"},
  {"url":"icon-192.png","sri":"sha384-ZVh3F3YCmkHFk70BDQk8i5PY0hfUzzg7Q8iYChcC1gO1X78YHZBTClBzSx7xtHb6"},
  {"url":"icon-512.png","sri":"sha384-7NgqHQvKMEGzV7lLHCyQHtDqmriKlZYPOeqe6Nft3B8QM0EYlJ+GYiH82I10G7Hv"}
];
// END BUILT

var PREFIX = "rvu-offline-";
var CACHE = PREFIX + VERSION + "-" + BUILD;
var SEEN = "rvu-versions-run";
var WAIT_MS = 3000;
var HOME = new URL("./", self.location.href).href;
var PAGE = HOME + "index.html";

function saved(href) {
  return caches.open(CACHE).then(function (c) { return c.match(href, { ignoreVary: true }); });
}

// integrity: a file that is not byte for byte the one the build saw is refused,
// so a copy can never mix two versions. no-cache: ask the server, reuse the
// browser's copy if unchanged.
function download(file) {
  var get = function (url) {
    return fetch(url, { cache: "no-cache", credentials: "omit", integrity: file.sri }).then(function (res) {
      if (!res.ok) throw new Error(res.status + " " + url);
      return res;
    });
  };
  var url = new URL(file.url, HOME).href;
  var unpkg = "https://unpkg.com/";
  return get(url).catch(function (e) {
    if (url.indexOf(unpkg) !== 0) throw e;
    return get("https://cdn.jsdelivr.net/npm/" + url.slice(unpkg.length)); // same file, same hash
  });
}

// The page goes in last: a copy without it is unfinished and never opens.
function save() {
  return saved(PAGE).then(function (done) {
    if (done) return;
    return caches.open(CACHE).then(function (c) {
      var put = function (f) {
        return download(f).then(function (res) { return c.put(new URL(f.url, HOME).href, res); });
      };
      return Promise.all(FILES.map(put)).then(function () { return put(INDEX); });
    });
  });
}

// One entry per version, so that two workers noting at once cannot undo each
// other the way a single "newest" value could. If a newer one can't be noted
// (the phone is full), the copy goes instead: deleting needs no space.
function note(version) {
  return caches.open(SEEN).then(function (c) { return c.put(HOME + "ran/" + version, new Response("")); })
    .catch(function () { return version > VERSION ? caches.delete(CACHE) : null; });
}

// The saved page, unless a newer version has run on this phone.
function savedPage() {
  return caches.open(SEEN).then(function (c) { return c.keys(); }).then(function (ran) {
    var newer = ran.some(function (r) { return Number(r.url.split("/ran/")[1]) > VERSION; });
    return newer ? undefined : saved(PAGE);
  }).catch(function () {});
}

// Older copies go only when a page of this version has finished loading and no
// other page of the app is open: one of an older version may still be loading
// its scripts from them. Only lower version numbers: a newer worker may be
// saving its copy at this very moment.
function tidy() {
  return self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (open) {
    return open.filter(function (w) { return w.url.indexOf(HOME) === 0; }).length > 1 ? [] : caches.keys();
  }).then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0 && parseInt(n.slice(PREFIX.length), 10) < VERSION; })
      .map(function (n) { return caches.delete(n); }));
  });
}

// { res, version } from the network, or null for no answer, an error page or
// something that is not this app (a hospital Wi-Fi sign-in page).
function livePage() {
  return fetch(PAGE, { cache: "no-cache" }).then(function (res) {
    if (!res.ok || res.redirected) return null;
    return res.clone().text().then(function (html) {
      var m = /var ASSET_V = "(\d+)"/.exec(html);
      return m ? { res: res, version: Number(m[1]) } : null;
    });
  }).catch(function () { return null; });
}

function openPage(request) {
  return savedPage().then(function (copy) {
    if (!copy) return fetch(request);
    var tooSlow = new Promise(function (resolve) { setTimeout(function () { resolve(null); }, WAIT_MS); });
    return Promise.race([livePage(), tooSlow]).then(function (live) {
      // Asked again: another tab may have opened a newer version meanwhile.
      if (!live) return savedPage().then(function (still) { return still || fetch(request); });
      var open = function () { return live.res; };
      return live.version > VERSION ? note(live.version).then(open, open) : open();
    });
  });
}

// Any saved version: the address carries ?v=, so it can only be the right one.
function openFile(request) {
  return saved(request.url).then(function (hit) {
    return hit || caches.keys().then(function (names) {
      return names.filter(function (n) { return n.indexOf(PREFIX) === 0; }).reduce(function (before, n) {
        return before.then(function (found) {
          return found || caches.open(n).then(function (c) { return c.match(request.url, { ignoreVary: true }); });
        });
      }, Promise.resolve());
    });
  }).catch(function () {}).then(function (hit) { return hit || fetch(request); });
}

var OURS = {};
FILES.forEach(function (f) { OURS[new URL(f.url, HOME).href] = true; });

self.addEventListener("install", function (event) {
  event.waitUntil(save().then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (event) {
  var request = event.request, href = request.url;
  if (request.method !== "GET") return;
  if (request.mode === "navigate") {
    var bare = href.split("#")[0].split("?")[0];
    if (bare !== HOME && bare !== PAGE) return;
    event.respondWith(openPage(request));
  } else if (OURS[href] || href.indexOf(HOME + "js%20") === 0) {
    event.respondWith(openFile(request));
  }
});

// index.html says which version is running once it has loaded. A page that did
// not come through here can be newer than the copy; and a copy the browser
// cleared away is saved again.
self.addEventListener("message", function (event) {
  var running = event.data && event.data.rvuVersion;
  if (typeof running !== "number") return;
  event.waitUntil(note(running).then(function () { return running === VERSION ? save().then(tidy) : null; }).catch(function () {}));
});
