/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const demoAuthors = [
  {
    _id: 'demo-author-editorial',
    name: 'Inktale Editorial',
    username: 'inktaleeditorial',
    bio: 'Software engineer & editorial designer exploring web architecture, typography, and developer tooling.',
    profilePhoto: { url: '/images/profilePhoto-default.svg' },
    createdAt: new Date('2025-01-12T08:00:00Z'),
    blogPublished: 2,
    totalReactions: 214,
    totalVisits: 4820
  },
  {
    _id: 'demo-author-elena',
    name: 'Elena Vance',
    username: 'elenavance',
    bio: 'Staff frontend architect writing about design systems, CSS craft, and accessible interfaces.',
    profilePhoto: { url: '/images/profilePhoto-default.svg' },
    createdAt: new Date('2025-03-04T10:30:00Z'),
    blogPublished: 2,
    totalReactions: 186,
    totalVisits: 3910
  },
  {
    _id: 'demo-author-marcus',
    name: 'Marcus Chen',
    username: 'marcuschen',
    bio: 'Distributed systems builder focused on serverless runtimes, observability, and resilient APIs.',
    profilePhoto: { url: '/images/profilePhoto-default.svg' },
    createdAt: new Date('2025-05-19T14:15:00Z'),
    blogPublished: 2,
    totalReactions: 159,
    totalVisits: 3240
  }
];

const authorById = Object.fromEntries(demoAuthors.map((a) => [a._id, a]));

const demoBlogs = [
  {
    _id: 'demo-editorial-typography-web',
    title: 'Designing Calm Editorial Interfaces for Long-Form Reading',
    category: 'Design Systems',
    banner: { url: '/images/banners/banner-1.svg' },
    owner: authorById['demo-author-editorial'],
    readingTime: 6,
    reaction: 128,
    totalBookmark: 64,
    totalVisit: 2740,
    createdAt: new Date('2026-03-18T09:00:00Z'),
    updatedAt: new Date('2026-03-18T09:00:00Z'),
    content: `Great reading interfaces disappear the moment the first paragraph begins. When typography, measure, and vertical rhythm are tuned with care, the reader never notices the chrome—only the ideas on the page.

## Measure, Rhythm, and Contrast

Most web articles fail at the basics before a single color token is chosen. A line length between **60 and 72 characters** keeps eye travel effortless, while a generous line height around \`1.75\` gives serif letterforms room to breathe.

> Typography is what language looks like. Give prose quiet margins, deliberate hierarchy, and contrast that comforts rather than shouts.

### Pairing Editorial Serif with Grotesque UI

A classic pairing uses an expressive optical serif for headlines and a neutral geometric sans-serif for navigation, metadata, and controls:

\`\`\`css
:root {
  --font-editorial: 'Newsreader', Georgia, serif;
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

.article-prose {
  max-width: 68ch;
  line-height: 1.75;
  font-size: 1.0625rem;
}
\`\`\`

## Designing for Both Light and Dark Paper

Avoid pure \`#000000\` on \`#FFFFFF\`. Warm alabaster surfaces (\`#FAF9F6\`) paired with deep charcoal ink (\`#17181C\`) emulate fine book stock in daylight, while obsidian slate (\`#111215\`) with soft parchment ink (\`#EAE8E3\`) keeps late-night reading effortless.

- Reserve saturated accent colors for primary actions and active states.
- Keep borders hairline-thin (\`1px\`) with low opacity so cards feel architectural, not heavy.
- Persist theme preferences in \`localStorage\` and apply them before first paint to prevent theme flash.`
  },
  {
    _id: 'demo-serverless-express-patterns',
    title: 'Resilient Express Applications on Serverless Runtimes',
    category: 'Architecture',
    banner: { url: '/images/banners/banner-2.svg' },
    owner: authorById['demo-author-marcus'],
    readingTime: 7,
    reaction: 94,
    totalBookmark: 51,
    totalVisit: 1980,
    createdAt: new Date('2026-03-12T11:30:00Z'),
    updatedAt: new Date('2026-03-12T11:30:00Z'),
    content: `Traditional Node.js applications assume a long-lived process where database pools warm up once at boot. Serverless runtimes invert that assumption: functions spin up on demand, freeze between invocations, and scale horizontally in milliseconds.

## Exporting the App Without Blocking

The first step toward serverless compatibility is separating application construction from listening on a TCP port:

\`\`\`javascript
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(\`Listening on http://localhost:\${PORT}\`);
  });
}

module.exports = app;
\`\`\`

## Caching Database Connections Across Warm Invocations

Re-creating a MongoDB client on every HTTP request quickly exhausts connection limits and adds hundreds of milliseconds of TLS handshake overhead. Instead, cache the in-flight connection promise at module scope:

\`\`\`javascript
let connectionPromise = null;

async function connectDB(uri) {
  if (mongoose.connection.readyState === 1) return true;
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 4000
    });
  }
  await connectionPromise;
  return true;
}
\`\`\`

## Graceful Degradation by Default

A resilient platform never crashes on boot simply because an optional environment variable has not been configured yet. By detecting missing credentials and serving a curated read-only mode, previews and fresh deployments remain inspectable immediately.`
  },
  {
    _id: 'demo-css-tokens-dark-mode',
    title: 'Semantic Color Tokens That Scale Across Themes',
    category: 'Frontend',
    banner: { url: '/images/banners/banner-3.svg' },
    owner: authorById['demo-author-elena'],
    readingTime: 5,
    reaction: 112,
    totalBookmark: 59,
    totalVisit: 2290,
    createdAt: new Date('2026-03-06T15:00:00Z'),
    updatedAt: new Date('2026-03-06T15:00:00Z'),
    content: `Hardcoding hex values inside component stylesheets makes theme support fragile. Semantic design tokens decouple *what* a color means from *which* swatch represents it in a given mode.

## Three Layers of Color Architecture

1. **Primitive palette** — raw neutral and brand ramps.
2. **Semantic surface & ink tokens** — \`--surface\`, \`--surface-elevated\`, \`--ink-primary\`, \`--ink-muted\`.
3. **Component overrides** — rare, purposeful adjustments for interactive states.

> When every component speaks in terms of surfaces, ink, and hairlines, flipping from daylight to obsidian mode takes a single attribute on the root element.

\`\`\`css
[data-theme="dark"] {
  --bg: #111215;
  --surface: #181a1f;
  --text-primary: #eceae4;
  --border: rgba(255, 255, 255, 0.08);
}
\`\`\`

### Testing Contrast Early

Verify that secondary metadata maintains at least **4.5:1** contrast against elevated cards, not just the page canvas. Subtlety should never come at the expense of legibility.`
  },
  {
    _id: 'demo-markdown-publishing-pipeline',
    title: 'Building a Fast, Safe Markdown Publishing Pipeline',
    category: 'Engineering',
    banner: { url: '/images/banners/banner-4.svg' },
    owner: authorById['demo-author-editorial'],
    readingTime: 5,
    reaction: 86,
    totalBookmark: 42,
    totalVisit: 2080,
    createdAt: new Date('2026-02-26T08:45:00Z'),
    updatedAt: new Date('2026-02-26T08:45:00Z'),
    content: `Writers love Markdown because it keeps focus on structure rather than formatting toolbars. On the server, turning raw Markdown into crisp, syntax-highlighted HTML takes only a well-configured parser.

## Configuring markdown-it with Highlight.js

Disabling raw HTML injection while enabling typographer replacements gives you smart quotes, em-dashes, and safe output out of the box:

\`\`\`javascript
const MarkdownIt = require('markdown-it');
const hljs = require('highlight.js');

const markdown = new MarkdownIt({
  html: false,
  breaks: true,
  linkify: true,
  typographer: true,
  highlight(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value;
    }
    return '';
  }
});
\`\`\`

## Estimating Reading Time Accurately

A simple word-count heuristic at **200 words per minute** gives readers an immediate signal of commitment before they dive in, helping them decide whether to read now or save to their reading list.`
  },
  {
    _id: 'demo-accessible-micro-interactions',
    title: 'Subtle Motion and Tactile Feedback in Modern Web Apps',
    category: 'UX Craft',
    banner: { url: '/images/banners/banner-5.svg' },
    owner: authorById['demo-author-elena'],
    readingTime: 4,
    reaction: 74,
    totalBookmark: 33,
    totalVisit: 1620,
    createdAt: new Date('2026-02-19T13:20:00Z'),
    updatedAt: new Date('2026-02-19T13:20:00Z'),
    content: `Motion in an editorial product should feel like turning a crisp page—never like a slot machine. Short durations (\`160ms\` to \`240ms\`) with decelerating curves make interfaces feel responsive without drawing attention to themselves.

## Principles for Quiet Micro-Interactions

- **Respect reduced motion** using \`@media (prefers-reduced-motion: reduce)\`.
- **Animate composited properties** (\`transform\` and \`opacity\`) to stay locked at 60fps.
- **Give clear state feedback** on reactions, bookmarks, and form submissions with unobtrusive snackbars.

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
\`\`\`

Good interaction design rewards curiosity quietly and stays out of the way of reading.`
  },
  {
    _id: 'demo-observability-side-projects',
    title: 'Pragmatic Performance Budgets for Full-Stack Node Apps',
    category: 'Performance',
    banner: { url: '/images/banners/banner-6.svg' },
    owner: authorById['demo-author-marcus'],
    readingTime: 6,
    reaction: 65,
    totalBookmark: 29,
    totalVisit: 1260,
    createdAt: new Date('2026-02-10T16:10:00Z'),
    updatedAt: new Date('2026-02-10T16:10:00Z'),
    content: `Server-rendered HTML with progressive enhancement remains one of the fastest ways to ship content-focused web applications. Without megabytes of client-side hydration bundles, first contentful paint arrives almost instantaneously.

## High-Leverage Wins

1. **Enable gzip/brotli compression** on dynamic HTML and CSS responses.
2. **Use vector SVGs** for icons, brand marks, and editorial illustrations—crisp on every DPI at a fraction of PNG file sizes.
3. **Transform user uploads** at the edge or via CDN query parameters so thumbnails never ship 4K raw images.

> Speed is a feature readers feel before they read a single headline.

When your median HTML response renders in under 50ms and your stylesheets stay lean, every navigation feels instantaneous.`
  }
];

const getDemoBlogs = () => demoBlogs;

const getDemoBlogById = (id) => demoBlogs.find((blog) => String(blog._id) === String(id)) || null;

const getDemoOwnerBlogs = (ownerId, excludeBlogId, limit = 3) =>
  demoBlogs
    .filter((blog) => String(blog.owner._id) === String(ownerId) && String(blog._id) !== String(excludeBlogId))
    .slice(0, limit);

const getDemoUserByUsername = (username) => {
  const author = demoAuthors.find((u) => u.username === username);
  if (!author) return null;
  const userBlogs = demoBlogs.filter((b) => b.owner.username === username);
  return {
    ...author,
    blogs: userBlogs.map((b) => b._id),
    blogPublished: userBlogs.length
  };
};

const getDemoBlogsByUsername = (username) =>
  demoBlogs.filter((b) => b.owner.username === username);

module.exports = {
  demoAuthors,
  demoBlogs,
  getDemoBlogs,
  getDemoBlogById,
  getDemoOwnerBlogs,
  getDemoUserByUsername,
  getDemoBlogsByUsername
};
