/* dailing-support-20261224 达令客服/开通推送 service worker */
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", (e) => {
  let d = { title: "达令", body: "你有新消息", url: "./index.html" };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch (_) {
    try { if (e.data) d.body = e.data.text(); } catch (_) {}
  }
  e.waitUntil(self.registration.showNotification(d.title || "达令", {
    body: d.body || "",
    icon: "icon-dailing-192.png",
    badge: "icon-dailing-192.png",
    tag: d.tag || "dailing",
    data: { url: d.url || "./index.html" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./index.html";
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) {
      if ("focus" in w) { try { await w.navigate(url); } catch (_) {} return w.focus(); }
    }
    return self.clients.openWindow(url);
  })());
});
