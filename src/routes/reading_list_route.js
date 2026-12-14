/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';


/**
 * node modules
 */
const router = require('express').Router();


/**
 * custom modules
 */
const { renderReadingList } = require('../controllers/reading_list_controller');


// GET route: Render the reading list page.
router.get(['/', '/page/:pageNumber'], renderReadingList);


module.exports = router;