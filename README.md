# The Arcade

My personal site and the home for this semester's browser games, built with **SvelteKit** (Svelte 5). It has a landing page, the Dev Mini crossword, **2048**, a two-player **Battleship**, a live **Liar's Dice** for three to six players, accounts, an about page and a contact page.

The project spans three repositories:

| Repository | What it is |
| --- | --- |
| **arcade** (this one) | The SvelteKit app: pages, components, and the server code that talks to the API |
| **arcade-api** | The Hono and MongoDB backend: accounts, Battleship, and the WebSocket services for Liar's Dice and the chat. https://github.com/zgdhdnd/p4-arcade-api |
| **@zgdhdnd/arcade-core** | The npm package with the rules of the games and the types of the socket messages. https://www.npmjs.com/package/@zgdhdnd/arcade-core |

- Live site: https://p4-arcade.onrender.com

## Pages

| Route | What's there |
| --- | --- |
| `/` | Landing page and the arcade's game cabinets |
| `/crossword` | Dev Mini, a 5×5 crossword |
| `/2048` | 2048 |
| `/games/battleship` | Battleship lobby: your games, games waiting for an opponent, finished games |
| `/games/battleship/[id]` | One Battleship game: ship placement, then the two boards |
| `/games/liars-dice` | Liar's Dice lobby: create a room, join one by code, your games, live games to watch, finished games |
| `/games/liars-dice/[id]` | One room: the waiting room, then the live game, then the standings |
| `/high-score` | The ten players who have won the most games of Battleship and Liar's Dice |
| `/chat` | One live chat room for all players |
| `/login`, `/register` | Log in, or create an account |
| `/about`, `/contact` | About me, and how to reach me |

## How Liar's Dice works

```
browser ──page loads, POST /ticket──▶ SvelteKit server ──HTTP + Bearer token──▶ arcade-api
   └───────────────────── WebSocket, opened with the ticket ─────────────────────▲
```

- **Rules:** three to six players with five dice each, and ones are wild. Each bid is more dice, or the same number of a higher face. The arcade-api README lists every rule, and every socket message.
- **Connecting:** the login cookie can't be read by page scripts, and it isn't sent to the API's address. So the page asks `/ticket` for a ticket that lasts 15 seconds and works once, and sends it as its first socket message.
- **The server decides everything.** The page only draws the latest `state` message and sends `bid`, `challenge` and so on. A state never includes other players' hidden dice. The page uses `isLegalBid` from arcade-core to grey out illegal bids, but the server checks again.
- **Watching:** anyone can watch a game, logged in or not. If the API says you can't join a room, the page connects as a spectator: it sends `watch` with the room code instead of a ticket. The server only sends spectators what everyone can see, and refuses any move from them.
- **Reconnecting:** if the socket closes, or stops answering, the page gets a new ticket and tries again, waiting a little longer each time. Reloading the page or following the link again works too.
- **Typed messages:** `connection.svelte.ts` imports `ClientMessage` and `ServerMessage` from arcade-core, as the API does. If a message changes in the package, `tsc` fails on whichever side hasn't caught up.
- **Waking the API:** opening the site sends one request to `/wake`, which calls the API. If that's slow, a banner explains the wait. Nothing runs on a timer to keep the API awake.
- **Accessibility:**
  - Everything works from the keyboard: the number box, the dice (a radio group, so use the arrow keys), and the buttons.
  - Dice have pips and text labels, and the wild one is a star. Connection, turns and dice counts are written out, not only coloured.
  - Each change is announced through an `aria-live` region.

## How the chat works

- It uses a WebSocket, opened with a ticket from `/ticket` in the same way as Liar's Dice. You need to be logged in.
- The page gets the latest 50 messages when it connects, and "Show older messages" loads the rest, 50 at a time. They are kept in MongoDB for good.
- What you typed stays in the box until the server has saved it, so a lost connection doesn't lose your message.
- The page reconnects by itself. It disconnects after being in a background tab for five minutes, so a forgotten tab doesn't keep the API awake, and reconnects when you come back.

## How Battleship works

```
browser ──form posts / page loads──▶ SvelteKit server ──fetch + Bearer token──▶ arcade-api ──▶ MongoDB
```

- **For Battleship, the browser never calls the API.** Every request goes through SvelteKit's server: `load` functions, form actions, or the one `+server.ts` endpoint used for polling. They all use `src/lib/server/api.ts`.
- **Sessions:** logging in returns a session token, which SvelteKit stores in an `httpOnly`, `sameSite=lax` cookie that page scripts can't read. `src/hooks.server.ts` turns the cookie into `locals.user` on every request by calling `GET /api/auth/me`. Logging out deletes the session in the API, then the cookie.
- **The server decides everything:** ship positions, turns, hits, sinking and the winner. The page only receives what the API allows the viewer to see. The opponent's ships are left out until they sink.
- **Placing ships (extra credit):** each new game starts with a random fleet. Players can drag ships around, using a mouse, touch or the keyboard, and then "Lock in my ships". The game begins once both players have done that.
- **Polling (extra credit):** while a game is in progress, the page asks `/games/battleship/[id]/version` every 15 seconds. If the game's version number has changed, it reloads the page's data with `invalidateAll()`, without reloading the page.
- **Animations (extra credit):** misses splash in, hits burst in, and sunk ships shake. These play for both players: the shooter sees them straight away, and the opponent sees them when polling brings the shot in.
- **Accessibility:**
  - The boards are tables with row and column headers. The enemy board is a grid of buttons: use the arrow keys to aim and Enter to fire.
  - Hit, miss and sunk use different SVG shapes (a cross, a ring, and a boxed cross), not just colour.
  - Status changes are announced through an `aria-live` region.

## Structure

```
src/
  app.css                         design tokens (colours, type scale, spacing) and shared styles
  env.ts                          declares the API_URL environment variable
  hooks.server.ts                 reads the session cookie and sets locals.user
  lib/
    server/api.ts                 the only code that calls arcade-api, plus the cookie helpers
    battleship/types.ts           shapes of the API's responses
    liars-dice/connection.svelte.ts   the WebSocket: tickets, messages, reconnecting
    chat/connection.svelte.ts     the chat's WebSocket
    liars-dice/text.ts            turns a room's state into sentences
    game/game2048.svelte.ts       shared 2048 state
    crossword/puzzle.ts           crossword clues and answers
    components/
      layout/                     SiteHeader (nav and account links), SiteFooter, WakeBanner
      battleship/                 BattleBoard, ShipPlacer, ShotMark, Legend, GameList
      liars-dice/                 Die, BidForm, PlayerList, WaitingRoom, LastRound, Countdown, Standings
      auth/                       AuthPanel, FormField
      game2048/, crossword/, home/, about/, contact/
  routes/
    +layout.server.ts             passes the logged-in user to every page
    +layout.svelte                header, loading bar, footer
    +error.svelte                 error page (401, 403, 404, 503 …)
    login/, register/, logout/    auth pages and their form actions
    games/battleship/             lobby (load, create and join actions)
    games/battleship/[id]/        game page (load, join, ships and shot actions)
    games/battleship/[id]/version/+server.ts   used by polling
    games/liars-dice/             lobby (load, create and join actions)
    games/liars-dice/[id]/        one room
    high-score/                   the players with the most wins
    chat/                         the chat room
    ticket/+server.ts             gets a socket ticket from the API
    wake/+server.ts               wakes the API
static/images/                    pictures and the favicon
```

## Run it locally

Both servers need to be running. Start the API first, in the `arcade-api` folder:

```bash
npm run dev
```

Then, in this folder:

```bash
npm install
npm run dev
```

Open http://localhost:5173.

To play as several people on one computer, use a different address for each, such as `http://a.localhost:5173`, `http://b.localhost:5173` and `http://c.localhost:5173`. Chrome sends them all to your own machine but keeps their logins separate. To join a room, type its code: copying the link would also copy the other player's address.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | `tsc --noEmit` on the TypeScript files |
| `npm run check` | The same for the Svelte components (svelte-check) |
| `npm run build` | Builds the Node server into `build/` |
| `node build` | Runs the built server (what Render runs) |

## Environment variables

| Name | Meaning |
| --- | --- |
| `API_URL` | arcade-api's public URL, `https://p4-arcade-api.onrender.com`. Browsers open their WebSocket here too, so it can't be a private address. Defaults to `http://localhost:3000` |
| `ORIGIN` | This site's own public URL, `https://p4-arcade.onrender.com`. adapter-node needs it so form posts pass SvelteKit's CSRF check |
| `PORT` | Set by Render |

See `.env.example`. Never commit a real `.env`.

## Deploy to Render

Deploy arcade-api first, then create a **Web Service** for this repository:

- Build command: `npm ci --include=dev && npm run build`
- Start command: `node build`
- Environment: `API_URL` (the API's Render URL) and `ORIGIN` (this service's own Render URL)

## Credits

- Built with SvelteKit, Svelte 5, Vite and `@sveltejs/adapter-node`.
- 2048 is Gabriele Cirulli's game. Battleship is the classic Milton Bradley game. Liar's Dice is a traditional game. All were written here from the rules, with no code taken from other versions.
- Fonts: system UI fonts and Georgia. The puzzle, the icons and the illustrations were made for this site.
- Much of the code was written with help from Claude Code (Anthropic).
