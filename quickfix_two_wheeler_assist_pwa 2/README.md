# QuickFix Two-Wheeler Assist — PWA
A lightweight, installable web app for roadside assistance. Works on Android and iOS as a home screen app.

## Features
- One-tap call and WhatsApp
- Share live location (uses browser geolocation)
- Installable (Add to Home Screen)
- Offline caching for core files

## How to run locally
1. Use any static server. For example, with Python:
   ```bash
   python3 -m http.server 5173
   ```
2. Open http://localhost:5173 in your phone’s browser (same Wi‑Fi) or on desktop.
3. Tap “Install App” when prompted, or add to home screen from the browser menu.

## Deploy for free
- GitHub Pages, Netlify, Cloudflare Pages, Vercel (just drop the folder).

## Customise
- Replace the phone number in `app.js` (WhatsApp), and in `index.html` for the call button (tel link).
- Edit texts in `index.html` and styles in `styles.css`.
- Replace icons in `icons/`.

## Notes
- Geolocation prompts the user and needs HTTPS in production.
- WhatsApp requires the app to be installed on the device.
