# Real-Time Chat App

Find a registered user by email, open a one-to-one conversation and exchange text messages in real time. MongoDB stores the messages so you can reopen a chat and read its recent history.

## Features

- Register and sign in with email and password.
- Search by exact email address and start or reopen a private chat.
- Receive messages through Socket.IO across connected tabs.
- View recent conversations with last-message previews.
- Load the latest 50 messages when opening a conversation or reconnecting with it selected.
- Merge saved history with incoming messages by database ID to avoid duplicate bubbles.

The current app supports private text chat. Group creation, media uploads, recipient read receipts and end-to-end encryption are outside the implemented flow.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, Redux Toolkit, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express, Socket.IO |
| Data | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs, cookie-parser, express-validator |

## Run locally

Use a recent Node.js release such as Node 24, npm and a running MongoDB instance or MongoDB Atlas connection. Start in the directory containing both `backend/` and `frontend/`. Each has its own package manifest.

### 1. Install dependencies

```sh
npm --prefix backend install
npm --prefix frontend install
```

### 2. Configure the backend

Run this command twice to generate two independent secrets.

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Create `backend/.env` and replace both placeholders with the generated values. Keep this file out of version control.

```dotenv
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/real_time_chat
ACCESS_TOKEN=<first-generated-secret>
REFRESH_TOKEN=<second-generated-secret>
```

The secrets must be different and at least 32 characters each. To use Atlas, replace the local URI with the connection string for your database. Set port 5000 explicitly because the backend defaults to 5001 and the Vite proxy targets 5000.

### 3. Configure the frontend

Create `frontend/.env` with the API base path.

```dotenv
VITE_API_URL=/api
```

Leave `VITE_SOCKET_URL` unset for local development. The active client in `frontend/src/lib/socket.js` uses the browser's origin. Vite proxies both `/api` and `/socket.io` to the backend.

### 4. Start both processes

In one terminal, start the backend.

```sh
npm --prefix backend start
```

In a second terminal, start Vite.

```sh
npm --prefix frontend run dev
```

Open the URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). The backend's optional development script requires nodemon, which is absent from the supplied package manifest.

### 5. Try a conversation

1. Register two test accounts in separate browser profiles.
2. From the first account, search for the second account's exact email and select the result.
3. Send a text message. If the new chat is missing from the second account's sidebar, reload that page and open the conversation.
4. Reply from the second account. Check both windows for live updates.
5. Reload and reopen the chat to check that the messages were saved.

## How messaging works

1. The client sends the access token during the Socket.IO handshake. The server verifies it and joins the connection to a personal room named `user:<userId>`.
2. Starting a conversation generates the same sorted pair of user IDs in either direction. A unique partial index on `privateKey` protects against duplicate private conversations.
3. The client emits `send_message`. The server checks the conversation ID, membership and text length, saves the message and updates the conversation's `lastMessage` reference.
4. The server emits `new_message` to both members' personal rooms. Redux updates the open chat and any matching sidebar entry.
5. The sender receives a separate acknowledgement. A five-second timeout means the result is unconfirmed. Retrying can create a second message.

## API reference

All endpoints use the `/api` prefix shown below.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account and start a session |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/refresh` | Rotate the refresh cookie and issue a new access token |
| POST | `/api/auth/logout` | Clear the browser cookie |
| GET | `/api/auth/me` | Request the current profile |
| GET | `/api/users/search?email=…` | Find a registered user |
| POST | `/api/conversations/private` | Create or reopen a conversation using `receiverId` |
| GET | `/api/conversations` | List private conversations |
| GET | `/api/conversations/:conversationId/messages` | Load recent messages for a conversation member |

Profile, user search and conversation endpoints require an access token in the `Authorization: Bearer <token>` header. The access token lasts 15 minutes. The refresh cookie lasts seven days and rotates on a successful refresh. A new login replaces the account's stored refresh token.

## Serve the frontend through Express

Build the frontend with `VITE_API_URL=/api` and leave `VITE_SOCKET_URL` unset for same-origin hosting.

```sh
npm --prefix frontend run build
npm --prefix backend start
```

Express serves `frontend/dist` and handles client-side routes. A production deployment requires HTTPS for the Secure refresh cookie. Review session handling before deploying to real users.

## Known limitations

- New conversations can require a sidebar reload on the recipient's first message.
- The history endpoint returns a maximum of 50 messages per request and has no older-history cursor.
- Server-side logout revocation and profile field mapping need correction.
- An expired socket handshake does not automatically refresh credentials.
