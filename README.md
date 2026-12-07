# 📋 Shared Clipboard

**Share. Sync. Collaborate.**

A real-time clipboard sharing application for transferring text, links, code snippets, images and files between devices through temporary rooms.

🌐 **Live Application:** [Shared Clipboard](https://shared-clipboard-6j6x.onrender.com/)

## Features

- **Instant room creation** — Generate temporary rooms with unique eight-character access codes.
- **No account required** — Join a room from another device using its access code.
- **Real-time synchronization** — WebSocket updates keep connected participants in sync.
- **Text and code sharing** — Share notes, links and code snippets.
- **File and image sharing** — Upload documents and images up to 10 MB.
- **Item ownership** — Participants can edit or delete their own text items.
- **Automatic expiry** — Rooms expire between one hour and seven days.
- **Responsive interface** — Desktop and mobile layouts.

## Using the application

1. Open the live application on the first device.
2. Create a room and share its access code.
3. Open the application on another device and join using that code.
4. Share text or upload a supported file.

## Technology

| Area | Technology |
|---|---|
| Backend | Node.js, TypeScript, Express 5 |
| Real-time communication | WebSockets (ws) |
| Frontend | HTML, CSS and JavaScript |
| Room storage | JSON file persistence |
| Hosting | Render |

## Operational notes

Room data is persisted to the server's local data/rooms.json file. Persistence across host restarts depends on the deployment having a persistent disk mounted for that directory. Without one, local file data may be lost when the service is replaced or restarted.

The room code is a bearer credential: anyone who knows it can join and access that room. Do not use rooms to share highly sensitive information.

## Project status

The application includes room creation, joining, real-time sharing, item editing and deletion, file uploads, and automatic room expiry. Deployment health and storage persistence should be monitored in the hosting environment.

## Author

Developed by Mickoryn

© 2026 Mickoryn. All rights reserved.
