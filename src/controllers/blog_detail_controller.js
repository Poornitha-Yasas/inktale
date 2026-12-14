/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const mongoose = require('mongoose');
const Blog = require('../models/blog_model');
const User = require('../models/user_model');
const markdown = require('../config/markdown_it_config');
const { isDBConnected } = require('../config/mongoose_config');
const { getDemoBlogById, getDemoOwnerBlogs } = require('../data/demo_data');

/**
 * Retrieves and renders the detail of a blog.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const renderBlogDetail = async (req, res, next) => {
  try {
    const { blogId } = req.params;

    if (!isDBConnected()) {
      const blog = getDemoBlogById(blogId);
      if (!blog) {
        return res.status(404).render('./pages/404', { sessionUser: req.session.user });
      }
      const ownerBlogs = getDemoOwnerBlogs(blog.owner._id, blog._id, 3);
      return res.render('./pages/blog_detail', {
        sessionUser: req.session.user,
        blog,
        ownerBlogs,
        user: null,
        markdown
      });
    }

    const isValidObjectId = mongoose.Types.ObjectId.isValid(blogId);
    if (!isValidObjectId) {
      return res.status(404).render('./pages/404', { sessionUser: req.session.user });
    }

    const blogExists = await Blog.exists({ _id: new mongoose.Types.ObjectId(blogId) });
    if (!blogExists) {
      return res.status(404).render('./pages/404', { sessionUser: req.session.user });
    }

    const blog = await Blog.findById(blogId)
      .populate({
        path: 'owner',
        select: 'name username profilePhoto'
      });

    const ownerBlogs = await Blog.find({ owner: { _id: blog.owner._id } })
      .select('title reaction totalBookmark owner readingTime createdAt banner')
      .populate({
        path: 'owner',
        select: 'name username profilePhoto'
      })
      .where('_id').nin(blogId)
      .sort({ createdAt: 'desc' })
      .limit(3);

    let user;
    if (req.session.user) {
      user = await User.findOne({ username: req.session.user.username })
        .select('reactedBlogs readingList');
    }

    res.render('./pages/blog_detail', {
      sessionUser: req.session.user,
      blog,
      ownerBlogs,
      user,
      markdown
    });
  } catch (error) {
    console.error('Error rendering blog detail page:', error.message);
    next(error);
  }
};

module.exports = renderBlogDetail;
