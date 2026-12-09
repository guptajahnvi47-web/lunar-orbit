# Lunar Orbit Consultancy: MERN website

A scroll-driven space website for Lunar Orbit Consultancy.

- **M**ongoDB: stores contact inquiries and the service cards (Mongoose)
- **E**xpress: JSON API, validation (zod), rate limiting, security headers (helmet)
- **R**eact: Vite + React 18, with the space scene drawn on a fixed canvas
- **N**ode: Node 20 or newer

## Run it locally

You need Node 20+ and a MongoDB (local or a free Atlas cluster).

```bash
npm install                      # installs client and server (npm workspaces)
cp server/.env.example server/.env
# edit server/.env: set MONGODB_URI and a real ADMIN_KEY
npm run seed                     # loads the three service cards into MongoDB
npm run dev                      # API on :5000, site on http://localhost:5173
```

The site renders even without the API (service cards fall back to bundled data), but the contact form needs the server and MongoDB.

## Production

```bash
npm run build                    # builds client/dist
NODE_ENV=production npm start    # Express serves the API and the built site on one port
```

Set `MONGODB_URI`, `ADMIN_KEY` and `NODE_ENV=production` as environment variables on your host (Render, Railway, a VPS with pm2, etc.). If you deploy behind a proxy such as nginx, keep `trust proxy` as it is so rate limiting sees real visitor IPs.

## API

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/health` | Server and database status |
| GET | `/api/services` | Service cards, sorted by `order` |
| POST | `/api/inquiries` | Public. `name`, `email`, `message` required; `company`, `interest` optional. 5 requests per 15 minutes per IP. A filled `website` field (honeypot) is silently dropped. |
| GET | `/api/inquiries` | Admin. Header `x-admin-key`. Query: `status`, `page`, `limit` |
| PATCH | `/api/inquiries/:id` | Admin. Body `{ "status": "new" \| "read" \| "replied" }` |

Read the inbox:

```bash
curl -H "x-admin-key: YOUR_KEY" "http://localhost:5000/api/inquiries?status=new"
```

## Project layout

```
client/
  public/moon.webp          logo moon (cut out from the supplied PDF)
  src/sky.js                scroll-driven canvas: stars, planets, moon, landing horizon
  src/components/           Header, FlightHud, Hero, Pillars, Services, Why, Contact, ContactForm, Footer
  src/styles.css            all styling (single dark theme)
server/
  src/index.js              app setup, security, static serving
  src/routes/               inquiries.js, services.js
  src/models/               Inquiry.js, Service.js
  src/data/services.js      seed data (edit, then npm run seed)
```

## Editing content

- Service cards: edit `server/src/data/services.js`, then `npm run seed`. The bundled fallback in `client/src/data/services.js` should match.
- Other copy lives in the component files under `client/src/components/`.
- Space scene tuning (planet positions, star count, moon path) is in `client/src/sky.js`.

## Not included yet

- Email notification when an inquiry arrives (add nodemailer or a service like Resend in `routes/inquiries.js`)
- An admin web page (inquiries are read through the admin API above)
- Automated tests
