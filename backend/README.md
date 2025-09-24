Backend SSE server for Fire Rescue

This simple Express server provides:

- POST /emergencies : Accepts JSON emergency payloads and stores them in an in-memory array.
- GET /emergencies : Returns the current list of emergencies.
- GET /events : Server-Sent Events endpoint that streams `initial` (full list) and `new-emergency` events.

How to run locally:

1. Open a terminal in the `backend` folder.
2. Install dependencies: npm install
3. Start the server using TypeScript directly (quick): npx ts-node server.ts

Alternatively, build and run with node (requires a build step):

1. npm install
2. npx tsc
3. node dist/server.js

The server listens on port 4000 by default.

WebSocket notes

- The server exposes a WebSocket endpoint at ws://localhost:4000/ws (or wss:// when served over TLS).
- When a new emergency is POSTed to /emergencies the server broadcasts a JSON message to connected WebSocket clients with the shape: { type: 'new-emergency', data: <emergency> }.
- Dashboard clients should connect to ws://<host>:4000/ws and listen for messages of type 'new-emergency' and ingest them into the local store.
