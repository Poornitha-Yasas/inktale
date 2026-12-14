/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

const Blog = require('../models/blog_model');
const { isDBConnected } = require('../config/mongoose_config');
const { getDemoBlogById } = require('../data/demo_data');

const updateVisit = async (req, res, next) => {
  try {
    const { blogId } = req.params;

    if (!isDBConnected()) {
      const demoBlog = getDemoBlogById(blogId);
      if (demoBlog) {
        demoBlog.totalVisit++;
      }
      return res.sendStatus(200);
    }

    const visitedBlog = await Blog.findById(blogId)
      .select('totalVisit owner')
      .populate({
        path: 'owner',
        select: 'totalVisits'
      });

    if (!visitedBlog) {
      return res.sendStatus(404);
    }

    visitedBlog.totalVisit++;
    await visitedBlog.save();

    if (visitedBlog.owner) {
      visitedBlog.owner.totalVisits++;
      await visitedBlog.owner.save();
    }

    res.sendStatus(200);
  } catch (error) {
    console.error('Error updating totalVisit:', error.message);
    next(error);
  }
};

module.exports = updateVisit;
