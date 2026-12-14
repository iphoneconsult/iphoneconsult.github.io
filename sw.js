self.addEventListener("install", () => {
  self.skipWaiting()
})

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url)
  if (url.pathname === "/api" || url.pathname.startsWith("/api/") || url.pathname.startsWith("/api-teste")) {
    return
  }
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})
