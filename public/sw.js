// Minimal Service Worker - Clean up only
self.addEventListener('activate', () => {
  self.unregister();
});
