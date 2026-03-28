const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require('../controllers/listing.js')
const multer  = require('multer')
const {storage} = require('../cloudConfig.js')
const upload = multer({ storage })


router
  .route('/')
  .get(listingController.indexroute)
  .post(
    isLoggedIn,
    upload.single('listing[image]') ,
    validateListing,
    wrapAsync(listingController.createListing)
  )

// New route
router.get("/new", isLoggedIn, listingController.newListing);

router
  .route('/:id')
  .get(listingController.showListing)
  .patch(isLoggedIn, isOwner, upload.single('listing[image]') ,validateListing, wrapAsync(listingController.updateListing))
  .delete(
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.deleteListing)
);

// Edit route
router.get("/:id/edit", isLoggedIn, isOwner, listingController.editListing);

module.exports = router;
