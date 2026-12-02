/* offline cache for the gym app */
const V = "gym-22aff1f1";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "img/Ab_Crunch_Machine_0.jpg", "img/Ab_Crunch_Machine_1.jpg", "img/Barbell_Bench_Press_-_Medium_Grip_0.jpg", "img/Barbell_Bench_Press_-_Medium_Grip_1.jpg", "img/Barbell_Hip_Thrust_0.jpg", "img/Barbell_Hip_Thrust_1.jpg", "img/Barbell_Squat_0.jpg", "img/Barbell_Squat_1.jpg", "img/Butterfly_0.jpg", "img/Butterfly_1.jpg", "img/Cable_Hammer_Curls_-_Rope_Attachment_0.jpg", "img/Cable_Hammer_Curls_-_Rope_Attachment_1.jpg", "img/Cable_Rope_Overhead_Triceps_Extension_0.jpg", "img/Cable_Rope_Overhead_Triceps_Extension_1.jpg", "img/Cable_Seated_Lateral_Raise_0.jpg", "img/Cable_Seated_Lateral_Raise_1.jpg", "img/Hack_Squat_0.jpg", "img/Hack_Squat_1.jpg", "img/Hyperextensions_Back_Extensions_0.jpg", "img/Hyperextensions_Back_Extensions_1.jpg", "img/Knee_Hip_Raise_On_Parallel_Bars_0.jpg", "img/Knee_Hip_Raise_On_Parallel_Bars_1.jpg", "img/Leg_Extensions_0.jpg", "img/Leg_Extensions_1.jpg", "img/Leg_Press_0.jpg", "img/Leg_Press_1.jpg", "img/Leverage_Incline_Chest_Press_0.jpg", "img/Leverage_Incline_Chest_Press_1.jpg", "img/Leverage_Iso_Row_0.jpg", "img/Leverage_Iso_Row_1.jpg", "img/Lying_Leg_Curls_0.jpg", "img/Lying_Leg_Curls_1.jpg", "img/Machine_Bench_Press_0.jpg", "img/Machine_Bench_Press_1.jpg", "img/Machine_Preacher_Curls_0.jpg", "img/Machine_Preacher_Curls_1.jpg", "img/Machine_Shoulder_Military_Press_0.jpg", "img/Machine_Shoulder_Military_Press_1.jpg", "img/Pullups_0.jpg", "img/Pullups_1.jpg", "img/Reverse_Machine_Flyes_0.jpg", "img/Reverse_Machine_Flyes_1.jpg", "img/Seated_Cable_Rows_0.jpg", "img/Seated_Cable_Rows_1.jpg", "img/Seated_Calf_Raise_0.jpg", "img/Seated_Calf_Raise_1.jpg", "img/Seated_Leg_Curl_0.jpg", "img/Seated_Leg_Curl_1.jpg", "img/Side_Lateral_Raise_0.jpg", "img/Side_Lateral_Raise_1.jpg", "img/Standing_Biceps_Cable_Curl_0.jpg", "img/Standing_Biceps_Cable_Curl_1.jpg", "img/Standing_Calf_Raises_0.jpg", "img/Standing_Calf_Raises_1.jpg", "img/Triceps_Pushdown_-_Rope_Attachment_0.jpg", "img/Triceps_Pushdown_-_Rope_Attachment_1.jpg", "img/Wide-Grip_Lat_Pulldown_0.jpg", "img/Wide-Grip_Lat_Pulldown_1.jpg", "img/mine-biceps.jpg", "img/mine-legcurl.jpg", "img/mine-row.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !fonts) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put("index.html", cp)); return r; })
      .catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r && (r.ok || r.type === "opaque")) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)); }
    return r;
  })));
});
