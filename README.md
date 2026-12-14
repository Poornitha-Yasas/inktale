# Inktale

**Inktale** is a modern full-stack editorial blogging platform built with **Express**, **EJS**, and **MongoDB**. Designed with a calm, typography-first reading experience, Inktale supports Markdown publishing with syntax highlighting, Cloudinary media uploads, user authentication, personal dashboards, reading lists, and persistent light/dark themes.

When deployed without a database connection string, Inktale automatically launches in a **Curated Preview (Demo) Mode** so every public route renders cleanly out of the box.

## Features

- **Editorial Reading & Publishing**: Write articles in Markdown with automatic reading-time estimation and Highlight.js syntax highlighting.
- **Light & Dark Paper Themes**: Refined warm alabaster and obsidian slate palettes with `localStorage` persistence and zero flash on load.
- **Full User Accounts & Sessions**: Secure registration/login with `bcrypt` password hashing and `express-session` (backed by `connect-mongo` when MongoDB is configured).
- **Author Dashboard & Analytics**: Track total visits, reactions, and published stories; edit or delete posts with confirmation dialogs.
- **Reactions & Reading Lists**: Bookmark articles to a personal reading list and react to stories.
- **Cloudinary Media Pipeline**: Upload banner images and profile avatars with automatic CDN resizing and compression.
- **Vercel Serverless Ready**: Pre-configured with `vercel.json`, `api/index.js`, cached serverless MongoDB connections, and resilient demo fallback.

## Tech Stack

- **Backend**: Node.js, Express 4, EJS, Mongoose, `express-session`, `connect-mongo`, `compression`
- **Content & Media**: `markdown-it`, `highlight.js`, Cloudinary SDK
- **Security**: `bcrypt`, `dotenv`
- **Frontend**: Semantic HTML5, custom CSS design tokens (`Newsreader` + `Inter` + `JetBrains Mono`), vanilla ES modules, crisp SVG brand & editorial assets

## Project Structure

```text
inktale/
├── api/
│   └── index.js              # Vercel serverless entrypoint
├── public/
│   ├── css/style.css         # Editorial design system & theme tokens
│   ├── images/               # Brand SVGs, favicon.svg, and editorial SVG banners
│   └── js/                   # Client-side modules (theme toggle, forms, reactions)
├── src/
│   ├── config/               # Mongoose (serverless-cached), Cloudinary, markdown-it
│   ├── controllers/          # Route controllers with demo fallback support
│   ├── data/demo_data.js     # Curated demo articles & author profiles
│   ├── middlewares/          # Session authentication guard
│   ├── models/               # Mongoose User & Blog schemas
│   ├── routes/               # Express route definitions
│   └── utils/                # Pagination, reading time, username helpers
├── views/
│   ├── layouts/              # Shared head & footer templates
│   ├── pages/                # Full-page EJS views
│   └── partials/             # Top bar, article cards, list items, pagination
├── app.js                    # Express app factory & local server entrypoint
├── vercel.json               # Vercel serverless routing & bundle config
└── .env.example              # Environment variable template
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your credentials (all optional for local demo preview):

| Variable | Description |
| --- | --- |
| `MONGO_CONNECTION_URI` | MongoDB connection string (falls back to curated demo mode if omitted) |
| `SESSION_SECRET` | Secret string used to sign session cookies |
| `SESSION_MAX_AGE` | Session cookie lifetime in milliseconds (e.g. `604800000` for 7 days) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for image uploads |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional — runs in demo mode without .env)
cp .env.example .env

# 3. Start the development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Author

**Poornitha Yasas** — [GitHub](https://github.com/Poornitha-Yasas)

## License

This project is licensed under the [MIT License](LICENSE).
