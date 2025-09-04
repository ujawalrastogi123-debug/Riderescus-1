let deferredPrompt;
const installBtn = document.getElementById('installBtn');
const shareLocationBtn = document.getElementById('shareLocationBtn');
const statusEl = document.getElementById('status');
const yearEl = document.getElementById('year');
const waBtn = document.getElementById('whatsAppBtn');

yearEl.textContent = new Date().getFullYear();

// PWA install prompt capture
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});

installBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js');
  });
}

// Helpers
function mapsLink(lat, lon) {
  return `https://maps.google.com/?q=${lat},${lon}`;
}
function waLink(text) {
  const phone = '919537744639'; // with country code but no '+' for wa.me
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

waBtn.addEventListener('click', () => {
  waBtn.href = waLink('Hi QuickFix, I need roadside help.');
});

// Geolocation and share
shareLocationBtn?.addEventListener('click', () => {
  if (!navigator.geolocation) {
    statusEl.textContent = 'Geolocation not supported on this device.';
    return;
  }
  statusEl.textContent = 'Fetching your live location…';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      const link = mapsLink(latitude, longitude);
      const message = `Hi QuickFix, I need roadside help. Here is my live location: ${link}`;
      statusEl.innerHTML = 'Location ready. You can send it via <a href="' + waLink(message) + '" target="_blank" rel="noopener">WhatsApp</a> or share the map link below:<br><a href="' + link + '" target="_blank" rel="noopener">Open Map</a>';
    },
    (err) => {
      statusEl.textContent = 'Could not get location: ' + err.message;
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  );
});
