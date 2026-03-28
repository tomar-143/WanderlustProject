const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {isLoggedIn} = require('../middleware.js');
const {savedURL} = require('../middleware.js');
const userController = require('../controllers/user.js')

router
  .route('/signup')
  .get(userController.renderSignupForm)
  .post(
  wrapAsync(userController.signup)
);

router
  .route('/login')
  .get(userController.renderLoginForm)
  .post(
  savedURL,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userController.login
);

//logout
router.get('/logout' , isLoggedIn, userController.logout);

module.exports = router;
