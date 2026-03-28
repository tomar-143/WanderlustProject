const express = require('express');
const router = express.Router({mergeParams: true});
const wrapAsync = require('../utils/wrapAsync.js');
const {validateReview , isLoggedIn , isReviewAuthor} = require('../middleware.js');
const reviewController = require('../controllers/review.js');

// Reviews post route
router.post('/', validateReview , isLoggedIn, wrapAsync(reviewController.reviewAdder));

// Review delete route
router.delete('/:reviewId' , isLoggedIn,isReviewAuthor,wrapAsync(reviewController.reviewDestroyer));

module.exports = router;