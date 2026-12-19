# Calm Space

A private, offline-first web app that helps you **wait out an urge**. Impulses and distressing urges often fade within 10 to 20 minutes, but there are few tools that help people get through that window. Calm Space gives you a 10-minute countdown and a rotating set of calming activities to redirect your attention until it passes.

**Live demo:** [add your deployed URL]  |  **Demo video:** [add your YouTube/Vimeo link]

> Calm Space is a distraction tool, not a replacement for professional help.

## Features
- **10-minute wait timer** with encouraging messages that change as time passes
- **13 calming activities:** 4-7-8 and box breathing, doodle, memory match, 5-4-3-2-1 grounding, ambient sounds (rain, ocean, hum), bubble pop, light painting, tap-a-tune, stack blocks, worry jar, falling stars, zen sand
- **Sound and motion feedback** on bubbles and stars (all synthesized in the browser)
- **Personal plan:** save trusted contacts and "things that help me", one tap to call them
- **Crisis lines for 8 countries:** Indonesia, Malaysia, Singapore, Australia, UK, US, Canada, India (tap to call)
- **Bahasa Indonesia and English**, dark mode, reduced-motion support, quick-exit button
- **Learns what helps:** activities you mark with a thumbs up appear more often
- **PWA:** installable and works fully offline

## Design decisions
- **Privacy first:** no backend, no accounts, no analytics. Mood, plan and preferences live only in `localStorage` on the device.
- **No external assets:** every sound is generated with the Web Audio API, every visual is CSS or canvas. This keeps it fast and offline-capable.
- **No streaks or scores,** because a broken streak can make someone feel like they failed.
- **Safety:** clear disclaimer, a help button on every screen, and region-specific crisis lines.

## Tech
Vanilla HTML, CSS and JavaScript (no framework, no build step). Web Audio API, Canvas 2D, Web Animations API, Service Worker, Web App Manifest.

## Run locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
Open over `http://localhost` or HTTPS so the service worker can register. Opening `index.html` directly also works, just without offline install.

## Project structure
```
index.html      markup and modals
style.css       styles, light and dark themes
app.js          i18n, timer, activities, audio, hotlines
manifest.json   PWA manifest
sw.js           offline cache
icons/          app icons
```

## Hotline data
Crisis line numbers were checked on 2026-12-18 against published sources. Numbers change, so please verify at [findahelpline.com](https://findahelpline.com).

## What's next
- User testing with real feedback and a short in-app check-in
- More languages (Javanese, Sundanese, Malay) and more countries
- Customizable timer length and activity favorites
- Accessibility audit with screen readers
- Optional guided audio for breathing

## Credits
Built for Arbiter Hacks V1. Developed with AI assistance (Claude) for code generation and review.
