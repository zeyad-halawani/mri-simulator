/* Offline cache for the MRI teaching simulator. */
const CACHE = "mri-sim-v1";
const FILES = ["index.html", "manifest.webmanifest", "assets/css/app.css", "assets/fonts/IBMPlexSansArabic-Regular.woff2", "assets/fonts/IBMPlexSansArabic-SemiBold.woff2", "assets/fonts/OFL-dm-sans.txt", "assets/fonts/OFL-ibm-plex.txt", "assets/fonts/OFL-lexend.txt", "assets/fonts/dm-sans-latin.woff2", "assets/fonts/fonts.css", "assets/fonts/lexend-latin.woff2", "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/js/app.js", "assets/js/content.js", "assets/js/i18n.js", "assets/js/viewer.js", "assets/vendor/LICENSE-niivue.txt", "assets/vendor/niivue.umd.js", "assets/volumes/aomic-0001-t1.nii.gz", "assets/volumes/isles-0062-adc.nii.gz", "assets/volumes/isles-0062-dwi.nii.gz", "assets/volumes/isles-0062-flair.nii.gz", "assets/volumes/isles-0062-lesion.nii.gz", "assets/volumes/openknee-oks001-pd-ax.nii.gz", "assets/volumes/openknee-oks001-pd-cor.nii.gz", "assets/volumes/openknee-oks001-pd-sag.nii.gz", "assets/volumes/prep-report.json", "assets/volumes/spider-12-t1.nii.gz", "assets/volumes/spider-12-t2-labels.nii.gz", "assets/volumes/spider-12-t2.nii.gz"];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(FILES);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async function () {
    const plain = req.headers.get("range") ? new Request(url.href) : req;
    const hit = await caches.match(plain) || await caches.match(req);
    if (hit) return hit;
    try { return await fetch(req); }
    catch (err) {
      if (req.mode === "navigate") {
        return caches.match(new URL("index.html", self.registration.scope));
      }
      throw err;
    }
  })());
});
