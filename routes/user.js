const express = require("express");
const router = express.Router();
const passport = require("passport");

const wrapAsync = require("../utils/wrapAsync.js");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

// ✅ SIGNUP ROUTES
router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

// ✅ LOGIN ROUTES
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl, // optional: saves intended URL before redirect
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login
  );

// ✅ LOGOUT
router.get("/logout", userController.logout);

module.exports = router;
