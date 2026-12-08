# Toast Notification UI Upgrade

A complete runnable reconstruction of the supplied 10.77-second tutorial video.

## What is reproduced from the video
- Heading: **TOAST NOTIFICATION UI UPGRADE**
- Basic Toast Notification with dark Success / Info / Warning / Error trigger buttons.
- Premium Toast Notification with green, blue, amber and red trigger buttons.
- Basic toast messages:
  - Success — Everything went smoothly!
  - Info — This is some information for you.
  - Warning — Be careful with this next step.
  - Error — Something went wrong.
- Premium translucent/gradient notification cards with circular status icons and close controls.
- Three code sample panels: HTML, CSS and JavaScript.

## Functionality
- Trigger each notification type in Basic or Premium independently.
- Notifications stack newest-first.
- Close button dismisses an individual toast.
- Toasts automatically dismiss after five seconds.
- Smooth enter and exit transitions.
- Live announcements through accessible status/alert roles.
- Rapid clicks are capped to four visible toasts per panel.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
toast-notification-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video shows the UI and sample code panels, but the source text is too small to read reliably character-by-character. This project recreates the visible design, labels, messages and working interactions; it is not a byte-for-byte extraction of the original author's source.
