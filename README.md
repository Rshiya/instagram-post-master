# Social content workspace

A TypeScript application for organizing page profiles, reviewing logged post insights and comparing reactions.

[App.tsx](src/App.tsx) coordinates account selection, the channel workspace and post dialogs. [server.ts](server.ts) is the development entry point. Use sample records for local testing and keep account credentials out of the repository.

## Run locally

From the repository root with Node.js and npm installed, run

```sh
npm install
npm run dev
```

Open the local address printed by the server. Run `npm run build` for the production bundle.
