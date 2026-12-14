/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const bcrypt = require('bcrypt');
const User = require('../models/user_model');
const { isDBConnected } = require('../config/mongoose_config');

/**
 * Render the login page.
 */
const renderLogin = (req, res) => {
  const { userAuthenticated } = req.session.user || {};

  if (userAuthenticated) {
    return res.redirect('/');
  }

  res.render('./pages/login');
};

/**
 * Handles the login process for a user.
 */
const postLogin = async (req, res, next) => {
  try {
    if (!isDBConnected()) {
      return res.status(503).json({
        message: 'Demo mode active — connect MongoDB via MONGO_CONNECTION_URI to sign in.'
      });
    }

    const { email, password } = req.body;
    const currentUser = await User.findOne({ email });

    if (!currentUser) {
      return res.status(400).json({ message: 'No user found with this email address.' });
    }

    const passwordIsValid = await bcrypt.compare(password, currentUser.password);

    if (!passwordIsValid) {
      return res.status(400).json({
        message: 'Invalid password. Please ensure you\'ve entered the correct password and try again.'
      });
    }

    req.session.user = {
      userAuthenticated: true,
      name: currentUser.name,
      username: currentUser.username,
      profilePhoto: currentUser.profilePhoto?.url
    };

    return res.redirect('/');
  } catch (error) {
    console.error('postLogin:', error.message);
    next(error);
  }
};

module.exports = {
  renderLogin,
  postLogin
};
