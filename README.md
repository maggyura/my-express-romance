<div align="center">

<img src="docs/banner.png" alt="MyChemicalDiary: Find a safe space to reflect on your day" width="100%">

<br><br>

[![CI](https://img.shields.io/github/actions/workflow/status/maggyura/my-express-romance/ci.yml?branch=main&label=CI&style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/maggyura/my-express-romance/actions/workflows/ci.yml)
[![CD](https://img.shields.io/github/actions/workflow/status/maggyura/my-express-romance/cd.yml?branch=main&label=CD&style=for-the-badge&logo=docker&logoColor=white)](https://github.com/maggyura/my-express-romance/actions/workflows/cd.yml)

![React](https://img.shields.io/badge/React_19-5A4FCF?style=flat-square&logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-1A1033?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4DD0C4?style=flat-square&logo=mongodb&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-8B1D5B?style=flat-square&logo=jest&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2F5BD3?style=flat-square&logo=docker&logoColor=white)

### [Live app](https://my-automated-romance.onrender.com/) &nbsp;•&nbsp; [Video](https://drive.google.com/drive/folders/1XvJdJpBvfji9C7WuKy65QinH3BAJIcsO) &nbsp;•&nbsp; [API docs](API.md)

[About](#about) · [Features](#features) · [Video](#video) · [Pipeline](#pipeline) · [Run it](#run) · [Tests](#tests) · [Patterns](#patterns) · [Security](#security) · [API](#api) · [Team](#team)

</div>

---

<a id="about"></a>

## -- About --

**MyChemicalDiary** is a diary of emotions in a pixel-art galaxy. Write notes about your day, tag each one with a mood, and take the MBTI and Enneagram tests to learn more about yourself. Notes are encrypted before they reach the database, so only you can read them in the app.

**Team:** Narmin Yusibzada · Narmina Sharifova · Farhad Budagov

*Final project for Software Engineering.*

<div align="center">
<img src="docs/demo.gif" alt="Writing a note, choosing a mood, changing the avatar and taking the MBTI test" width="85%">
<br>
<em>Write a note, dress up your avatar, and find out your MBTI type</em>
</div>

<a id="features"></a>

## Features

- **Diary:** write as many notes a day as you like, each with a title and a mood, and edit them later
- **Living moods:** point at a mood and it comes alive, with rain for sadness, flames for anger and roses for calm
- **Your own avatar:** hand-drawn hair, eyes and cloaks, about 2,000 combinations. Its eyes change with the mood of your latest note
- **Search:** find a note by any word in it, from any page with the search bar
- **Personality tests:** MBTI (20 questions) and Enneagram (18 questions), with a description of your result
- **Private by design:** encrypted notes and hashed passwords ([how it works](#security))
- **In progress:** profile badges for finished tests. The API already stores them

<a id="video"></a>

## Video

**[Watch the presentation](TODO-VIDEO-URL)**

| Segment | Timestamp |
|---|:---:|
| Introduction | 00:00 |
| PW#1–2 Repository tour | TODO |
| PW#2, PW#5 App and Docker container | TODO |
| PW#3 Tests | TODO |
| Bonus: design patterns | TODO |
| PW#4, PW#6, PW#7 Commit to production | TODO |
| PW#8 Failure and recovery | TODO |
| Wrap-up | TODO |

<a id="pipeline"></a>

## From commit to production

```mermaid
flowchart LR
    A[" Branch<br>and commit"] --> B[" Pull request<br>to main"]
    B --> C{" CI<br>build + Jest"}
    C -- fails --> A
    C -- passes --> D["Merge<br>into main"]
    D --> E[" CD builds the<br>Docker image"]
    E --> F[" GHCR"]
    D --> G[" Render<br>auto-deploy"]
    G --> H[" Live app"]
    I[" UptimeRobot"] -. "checks it is alive" .-> H
    H -. "if it breaks: rollback" .-> G
```

1. **Pull request.** [`ci.yml`](.github/workflows/ci.yml) installs everything, builds the frontend and runs the tests.
2. **Merge into `main`.** [`cd.yml`](.github/workflows/cd.yml) builds the Docker image and pushes it to GHCR with two tags: `latest` and the commit SHA.
3. **Deploy.** Render notices the new commit and deploys it.
4. **Monitoring.** UptimeRobot watches the app. If a deploy breaks it, we roll back to the previous one in Render.

<a id="run"></a>

## Run it locally

You need [Node.js 20.19+](https://nodejs.org) and a MongoDB database (a free [Atlas](https://www.mongodb.com/atlas) cluster works).

### 1. Get the code

```bash
git clone https://github.com/maggyura/my-express-romance.git
cd my-express-romance
```

### 2. Create a `.env` file in the project root

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/mychemicaldiary
JWT_SECRET=any_long_random_text
DIARY_ENCRYPTION_KEY=64_hex_characters
```

| Variable | Required | What it is for |
|---|:---:|---|
| `MONGODB_URI` | ✅ | Address of the MongoDB database |
| `JWT_SECRET` | ✅ | Signs the login token, so it can't be faked |
| `DIARY_ENCRYPTION_KEY` | ✅ | Encrypts the notes: 32 bytes written as 64 hex characters |
| `PORT` | | Server port, `2000` by default. Render sets it itself |

Write the values without quotes. This command generates a key for `DIARY_ENCRYPTION_KEY`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> [!WARNING]
> Never commit `.env`. If you lose `DIARY_ENCRYPTION_KEY`, the notes encrypted with it can't be read again.

### 3a. Run without Docker

```bash
npm ci
cd frontend
npm install
npm run build
cd ..
node src/index.js
```

Open **http://localhost:2000**.

<details>
<summary>Working on the frontend? Use the dev server</summary>

Keep the backend running, and in a second terminal:

```bash
cd frontend
npm run dev
```

Vite reloads the page when you save a file and forwards `/api` requests to port 2000.
</details>

### 3b. Run with Docker

```bash
docker build -t mychemicaldiary .
docker run --rm -p 2000:2000 --env-file .env mychemicaldiary
```

Open **http://localhost:2000**.

<details>
<summary>Something doesn't work?</summary>

| What you see | What to do |
|---|---|
| `The first argument must be of type string...` in `crypto.js` | `DIARY_ENCRYPTION_KEY` is missing from `.env` |
| `Invalid key length` when saving a note | The key must be exactly 64 hex characters |
| The server never prints `MongoDB connected!` | Check `MONGODB_URI`, and allow your IP address in Atlas under **Network Access** |
| `Can't find that` or a `404` on the main page | Build the frontend first: `npm run build` in `frontend/` |
| `npm ci` fails in `frontend/` | Use `npm install` there |

</details>

<a id="tests"></a>

## Tests

The tests use Jest and Supertest. They need the built frontend and `DIARY_ENCRYPTION_KEY` in `.env` (steps 2 and 3a), but no database.

```bash
npm test
```

**33 tests, covering 90% of the backend code.** They never touch the real database: the models are replaced with fakes (mocks).

| File | Tests | What it checks |
|---|:---:|---|
| [`app.test.js`](tests/app.test.js) | 11 | The main page and `/api/health` respond; guests and fake cookies get `401`; empty registration and login get `400` |
| [`backend-tests.js`](tests/backend-tests.js) | 15 | Registration, login, logout, profile, avatar and badges; creating, reading, editing and deleting notes; you can't edit someone else's note |
| [`security-tests.js`](tests/security-tests.js) | 7 | Notes are encrypted and decrypted correctly, a changed note can't be opened, passwords are stored only as hashes |

Or run them inside a Docker container, without installing Node.js (works in PowerShell and in macOS or Linux terminals):

```bash
docker run --rm --env-file .env -v "${PWD}:/app" -v /app/node_modules -v /app/frontend/node_modules -w /app node:20-alpine sh -c "npm ci && cd frontend && npm install && npm run build && cd .. && npm test"
```

<a id="patterns"></a>

## Design patterns

### Singleton: one database connection

**Where:** [`src/db.js`](src/db.js)

```js
let connection = null;

async function connectDB(){
    if(connection) {
        return connection; //if it already exists, return it
    }
    connection = await mongo.connect(process.env.MONGODB_URI);
    return connection;
}
```

**Why it fits:** our free Atlas plan limits the number of connections. `connectDB()` remembers the first one and always returns it, so the whole app shares a single connection.

### Chain of Responsibility: middleware

**Where:** [`src/index.js`](src/index.js), [`src/middleware/auth.js`](src/middleware/auth.js)

```mermaid
flowchart LR
    R["Request"] --> L["logger"] --> J["JSON"] --> C["cookies"] --> A{"requireAuth"}
    A -- "next()" --> H["route"]
    A -- "bad token" --> E["401"]
```

**Why it fits:** each link does one job, then passes the request on or stops it. Private routes just add `requireAuth` and never repeat the login check.

### Facade: encryption

**Where:** [`src/crypto/crypto.js`](src/crypto/crypto.js), used in [`src/routes/diary.js`](src/routes/diary.js)

```js
text: crypto.encrypt(text)               // saving a note
entry.text = crypto.decrypt(entry.text); // reading it back
```

**Why it fits:** the key, IV and auth tag stay hidden behind two simple functions. The backend and the encryption were written by different people, and the encryption can change without touching the routes.

<a id="security"></a>

## Security

What happens to every note:

```mermaid
sequenceDiagram
    actor U as You
    participant S as Express
    participant C as crypto.js
    participant D as MongoDB
    U->>S: "I love Michael Jackson"
    S->>S: requireAuth checks the login cookie
    S->>C: encrypt(text)
    C-->>S: iv : authTag : ciphertext
    S->>D: save the encrypted note
    Note over D: only unreadable text is stored here
```

This is how that note looks in the database:

```text
8bd374aed8ab0dfec6646984:89c5c963d2a40676804d402fb3cdd79d:da5345e970a9707f70f59fbf0bc3ae80e5d420892934
```

- **Notes** use AES-256-GCM. It hides the text and also detects if someone changed it. Moods are not encrypted.
- **Passwords** are never stored. We keep only a scrypt hash with a random salt for each user.
- **Login token** is a signed JWT that lasts 7 days, in an `httpOnly` cookie that scripts on the page can't read.
- **Your notes are only yours:** every diary request searches by the user's ID as well as the note's ID.

<a id="api"></a>

## API

Request and response examples are in [API.md](API.md).

<details>
<summary>All 11 endpoints</summary>

| Method | Address | What it does | Login |
|:---:|---|---|:---:|
| `POST` | `/api/auth/register` | Create an account | |
| `POST` | `/api/auth/login` | Log in | |
| `POST` | `/api/auth/logout` | Log out | |
| `GET` | `/api/diary` | Get all my notes | 🔒 |
| `POST` | `/api/diary` | Add a note | 🔒 |
| `PUT` | `/api/diary/:id` | Edit a note | 🔒 |
| `DELETE` | `/api/diary/:id` | Delete a note | 🔒 |
| `GET` | `/api/profile` | Get my profile | 🔒 |
| `PUT` | `/api/profile/avatar` | Save my avatar | 🔒 |
| `POST` | `/api/badges` | Add a badge | 🔒 |
| `GET` | `/api/health` | Check that the server is alive | |

</details>

<details>
<summary>Project structure</summary>

```text
my-express-romance/
├── .github/workflows/   CI and CD
├── frontend/            React app (Vite)
│   ├── public/          images and fonts
│   └── src/             pages, components, tests and their results
├── src/                 Express server
│   ├── crypto/          encryption of diary notes
│   ├── middleware/      login check
│   ├── models/          User and DiaryEntry
│   ├── routes/          auth, diary, profile, badges
│   ├── security/        password hashing
│   ├── db.js            MongoDB connection
│   └── index.js         entry point
├── tests/               Jest + Supertest
├── API.md
└── Dockerfile
```

</details>

<a id="team"></a>

## Who did what

| Member | Role | Contribution |
|---|---|---|
| **Narmin Yusibzada** [@maggyura](https://github.com/maggyura) | Team lead, backend | The whole Express backend and API docs, the first 11 tests, continuous delivery to GHCR, all avatar art |
| **Narmina Sharifova** [@Narmina7IT](https://github.com/Narmina7IT) | Database and security | MongoDB, note encryption, password hashing, the rest of the tests, Docker, monitoring and rollback |
| **Farhad Budagov** [@budagovfn](https://github.com/budagovfn) | Frontend | The whole React frontend and its design, MBTI and Enneagram tests, deployment on Render |

| Practical work | Done by |
|---|---|
| PW#1–4: Git and GitHub, web app, unit tests, CI | All three, together at one computer (committed by Narmin) |
| PW#5: Docker | Narmina |
| PW#6: Continuous delivery to GHCR | Narmin |
| PW#7: Deployment on Render | Farhad |
| PW#8: Monitoring and rollback | Narmina |

<div align="center">
<br>

*made with love for human creativity and a few too many merge commits*

</div>
