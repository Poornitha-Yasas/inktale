/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

/**
 * node modules
 */
const path = require('path');
const express = require('express');
try {
  require('dotenv').config();
} catch (_) {
  // dotenv is optional in production environments where env vars are injected
}
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');
const compression = require('compression');

/**
 * custom modules
 */
const register = require('./src/routes/register_route');
const login = require('./src/routes/login_route');
const { connectDB, disconnectDB, isDBConnected } = require('./src/config/mongoose_config');
const home = require('./src/routes/home_route');
const createBlog = require('./src/routes/create_blog_route');
const logout = require('./src/routes/logout_route');
const userAuth = require('./src/middlewares/user_auth_middleware');
const blogDetail = require('./src/routes/blog_detail_route');
const readingList = require('./src/routes/reading_list_route');
const blogUpdate = require('./src/routes/blog_update_route');
const profile = require('./src/routes/profile_route');
const dashboard = require('./src/routes/dashboard_route');
const deleteBlog = require('./src/routes/blog_delete_route');
const settings = require('./src/routes/settings_route');

/**
 * Initial express
 */
const app = express();

// Trust reverse proxy headers (e.g. Vercel, Nginx)
app.set('trust proxy', 1);

// Compress response body
app.use(compression());

/**
 * setting view engine & views directory
 */
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

/**
 * set public directory
 */
app.use(express.static(path.join(__dirname, 'public')));

/**
 * parse urlencoded and json bodies
 */
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '10mb' }));

/**
 * Serverless-safe MongoDB connection middleware
 */
let dbInitAttempted = false;
app.use(async (req, res, next) => {
  if (process.env.MONGO_CONNECTION_URI && !isDBConnected() && !dbInitAttempted) {
    dbInitAttempted = true;
    await connectDB(process.env.MONGO_CONNECTION_URI);
  }
  res.locals.isDemoMode = !isDBConnected();
  next();
});

/**
 * Resilient session store: uses MemoryStore by default and transparently upgrades
 * to MongoStore (reusing Mongoose's connection client) once MongoDB is connected.
 */
class ResilientSessionStore extends session.Store {
  constructor() {
    super();
    this.memoryStore = new session.MemoryStore();
    this.mongoStore = null;
  }

  getActiveStore() {
    if (isDBConnected()) {
      if (!this.mongoStore) {
        try {
          this.mongoStore = MongoStore.create({
            client: mongoose.connection.getClient(),
            collectionName: 'sessions',
            dbName: 'inktale'
          });
        } catch (error) {
          console.warn('MongoStore initialization warning, using MemoryStore:', error.message);
          return this.memoryStore;
        }
      }
      return this.mongoStore;
    }
    return this.memoryStore;
  }

  get(sid, callback) {
    return this.getActiveStore().get(sid, callback);
  }

  set(sid, sess, callback) {
    return this.getActiveStore().set(sid, sess, callback);
  }

  destroy(sid, callback) {
    return this.getActiveStore().destroy(sid, callback);
  }

  touch(sid, sess, callback) {
    const active = this.getActiveStore();
    if (typeof active.touch === 'function') {
      return active.touch(sid, sess, callback);
    }
    if (callback) callback();
  }
}

const sessionMaxAge = Number(process.env.SESSION_MAX_AGE) || 1000 * 60 * 60 * 24 * 7;

app.use(session({
  secret: process.env.SESSION_SECRET || 'inktale-editorial-session-secret',
  resave: false,
  saveUninitialized: false,
  store: new ResilientSessionStore(),
  cookie: {
    maxAge: sessionMaxAge,
    sameSite: 'lax'
  }
}));

/**
 * Public routes
 */
app.use('/register', register);
app.use('/login', login);
app.use('/logout', logout);
app.use('/', home);
app.use('/blogs', blogDetail);
app.use('/profile', profile);

/**
 * Explicit 404 preview route
 */
app.get('/404', (req, res) => {
  res.status(404).render('./pages/404', { sessionUser: req.session.user });
});

/**
 * User authorization middleware for protected routes
 */
app.use(userAuth);

/**
 * Protected routes
 */
app.use('/createblog', createBlog);
app.use('/readinglist', readingList);
app.use('/blogs', blogUpdate, deleteBlog);
app.use('/dashboard', dashboard);
app.use('/settings', settings);

/**
 * 404 catch-all handler
 */
app.use((req, res) => {
  res.status(404).render('./pages/404', { sessionUser: req.session.user });
});

/**
 * Global error handler
 */
app.use((err, req, res, next) => {
  console.error('Unhandled request error:', err.message);
  if (res.headersSent) {
    return next(err);
  }
  if (req.xhr || req.headers.accept?.includes('application/json')) {
    return res.status(500).json({ message: 'An unexpected error occurred. Please try again.' });
  }
  return res.status(500).render('./pages/404', { sessionUser: req.session?.user });
});

/**
 * Start server only when run directly (not when imported by Vercel serverless runtime)
 */
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  const server = app.listen(PORT, async () => {
    console.log(`Server listening on http://localhost:${PORT}`);
    dbInitAttempted = true;
    await connectDB(process.env.MONGO_CONNECTION_URI);
  });

  server.on('close', async () => {
    await disconnectDB();
  });
}

module.exports = app;
