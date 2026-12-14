/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const User = require('../models/user_model');
const Blog = require('../models/blog_model');
const getPagination = require('../utils/get_pagination_util');
const { isDBConnected } = require('../config/mongoose_config');
const { getDemoUserByUsername, getDemoBlogsByUsername } = require('../data/demo_data');

/**
 * Retrieves profile information of a user and renders the profile page.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const renderProfile = async (req, res, next) => {
  try {
    const { username } = req.params;

    if (!isDBConnected()) {
      const profile = getDemoUserByUsername(username);
      if (!profile) {
        return res.status(404).render('./pages/404', { sessionUser: req.session.user });
      }
      const allProfileBlogs = getDemoBlogsByUsername(username);
      const pagination = getPagination(`/profile/${username}/`, req.params, 20, allProfileBlogs.length);
      const profileBlogs = allProfileBlogs.slice(pagination.skip, pagination.skip + pagination.limit);

      return res.render('./pages/profile', {
        sessionUser: req.session.user,
        profile,
        profileBlogs,
        pagination
      });
    }

    const userExists = await User.exists({ username });
    if (!userExists) {
      return res.status(404).render('./pages/404', { sessionUser: req.session.user });
    }

    const profile = await User.findOne({ username })
      .select('profilePhoto username name bio blogs blogPublished createdAt');

    const pagination = getPagination(`/profile/${username}/`, req.params, 20, profile.blogs.length);

    const profileBlogs = await Blog.find({ _id: { $in: profile.blogs } })
      .select('title createdAt reaction totalBookmark readingTime banner')
      .populate({
        path: 'owner',
        select: 'name username profilePhoto'
      })
      .sort({ createdAt: 'desc' })
      .limit(pagination.limit)
      .skip(pagination.skip);

    res.render('./pages/profile', {
      sessionUser: req.session.user,
      profile,
      profileBlogs,
      pagination
    });
  } catch (error) {
    console.error('Error rendering profile:', error.message);
    next(error);
  }
};

module.exports = renderProfile;
