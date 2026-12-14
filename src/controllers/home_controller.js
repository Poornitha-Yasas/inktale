/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const Blog = require('../models/blog_model');
const getPagination = require('../utils/get_pagination_util');
const { isDBConnected } = require('../config/mongoose_config');
const { getDemoBlogs } = require('../data/demo_data');

/**
 * Controller function to render the home page with blog data.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const renderHome = async (req, res, next) => {
  try {
    if (!isDBConnected()) {
      const demoBlogs = getDemoBlogs();
      const pagination = getPagination('/', req.params, 18, demoBlogs.length);
      const latestBlogs = demoBlogs.slice(pagination.skip, pagination.skip + pagination.limit);

      return res.render('./pages/home', {
        sessionUser: req.session.user,
        latestBlogs,
        pagination
      });
    }

    const totalBlogs = await Blog.countDocuments();
    const pagination = getPagination('/', req.params, 18, totalBlogs);

    const latestBlogs = await Blog.find()
      .select('banner author createdAt readingTime title reaction totalBookmark')
      .populate({
        path: 'owner',
        select: 'name username profilePhoto'
      })
      .sort({ createdAt: 'desc' })
      .limit(pagination.limit)
      .skip(pagination.skip);

    res.render('./pages/home', {
      sessionUser: req.session.user,
      latestBlogs,
      pagination
    });
  } catch (error) {
    console.error('Error rendering home page:', error.message);
    next(error);
  }
};

module.exports = renderHome;
