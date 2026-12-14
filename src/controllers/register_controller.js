/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const bcrypt = require('bcrypt');
const User = require('../models/user_model');
const generateUsername = require('../utils/generate_username_util');
const { isDBConnected } = require('../config/mongoose_config');

/**
 * Render the register page.
 */
const renderRegister = (req, res) => {
  const { userAuthenticated } = req.session.user || {};

  if (userAuthenticated) {
    return res.redirect('/');
  }

  res.render('./pages/register');
};

/**
 * Handles the register process for a new user.
 */
const postRegister = async (req, res, next) => {
  try {
    if (!isDBConnected()) {
      return res.status(503).json({
        message: 'Demo mode active — connect MongoDB via MONGO_CONNECTION_URI to create an account.'
      });
    }

    const { name, email, password } = req.body;
    const username = generateUsername(name);
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashedPassword, username });

    res.redirect('/login');
  } catch (error) {
    if (error.code === 11000) {
      if (error.keyPattern?.email) {
        return res.status(400).send({ message: 'This email is already associated with an account.' });
      }
      if (error.keyPattern?.username) {
        return res.status(400).send({ message: 'This username is already in use.' });
      }
    }
    return res.status(400).send({ message: `Failed to register user.<br>${error.message}` });
  }
};

module.exports = {
  renderRegister,
  postRegister
};
