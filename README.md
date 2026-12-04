# Freelance Site (MERN)

A freelancing website for web development, backend/API work and digital marketing.

- **Front end:** React + Vite + React Router (`client/`)
- **Back end:** Node + Express + Mongoose (`server/`)
- **Database:** MongoDB running locally
- **Includes:** Home, Services, Work, About, Contact pages, a contact form saved to MongoDB, and a protected admin dashboard (`/admin`) to read inquiries and manage projects.

## 1. Install MongoDB locally

**Windows:** download the MSI from mongodb.com/try/download/community, choose Complete, keep "Install as a Service" ticked.

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:** follow mongodb.com/docs/manual/administration/install-community, then
```bash
sudo systemctl start mongod && sudo systemctl enable mongod
```

**Any OS with Docker:**
```bash
docker run -d --name mongodb -p 27017:27017 -v mongo_data:/data/db mongo:7
```

Verify with `mongosh` (you should get a prompt).

## 2. Install and configure the project

Requires Node.js 18 or newer.

```bash
npm run install:all          # installs root, server and client packages
```

`server/.env` is already created for local use. Open it and change:

```
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
JWT_SECRET=replace-with-a-long-random-string
```

Generate a secret with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## 3. Run

```bash
npm run seed                 # optional: adds 3 sample projects
npm run dev                  # starts API (port 5000) and site (port 5173)
```

Open http://localhost:5173. Admin page: http://localhost:5173/admin

## 4. Make it yours

Edit `client/src/config.js` (your name, email, social links, services text). Replace sample projects from `/admin`. Colours and fonts are CSS variables at the top of `client/src/styles.css`.

## Project structure

```
freelance-site/
├── package.json            root scripts (dev, seed, install:all)
├── server/
│   ├── index.js            Express app entry
│   ├── seed.js             sample data
│   ├── .env                local settings (not committed)
│   ├── config/db.js        MongoDB connection
│   ├── models/             Inquiry, Project
│   ├── routes/             auth, contact, projects
│   └── middleware/auth.js  JWT check for admin routes
└── client/
    ├── vite.config.js      proxies /api to the server in dev
    └── src/
        ├── config.js       site content
        ├── api.js          fetch helpers
        ├── components/     Navbar, Footer, ContactForm, ProjectCard
        └── pages/          Home, Services, Portfolio, About, Contact, Admin
```

## API

| Method | Route | Access |
|---|---|---|
| POST | /api/contact | public (rate limited) |
| GET / PATCH / DELETE | /api/contact(/:id) | admin |
| GET | /api/projects | public |
| POST / DELETE | /api/projects(/:id) | admin |
| POST | /api/auth/login | public |

## Deploy

1. **Database:** create a free MongoDB Atlas cluster and use its connection string as `MONGO_URI` in production.
2. **Backend (Render or Railway):** root `server`, build `npm install`, start `npm start`. Set `MONGO_URI`, `CLIENT_URL` (your site URL), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `JWT_SECRET`.
3. **Frontend (Vercel or Netlify):** root `client`, build `npm run build`, output `dist`. Set `VITE_API_URL` to `https://your-api.onrender.com/api`. Add a rewrite of all paths to `/index.html` so React Router works.

## Troubleshooting

- `ECONNREFUSED 127.0.0.1:27017`: MongoDB is not running. Start the service or container.
- Admin login says "not configured": fill in the three admin values in `server/.env` and restart.
- Projects page empty: run `npm run seed` or add projects in `/admin`.
- Port in use: change `PORT` in `server/.env` and the proxy target in `client/vite.config.js`.
