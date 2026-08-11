const express = require('express');
const router = express.Router();
const passport = require('passport');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger.json');

router.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Starts the Google OAuth login flow. Passport redirects to Google,
// Google redirects back to /google/callback (handled in app.js).
router.get('/login', passport.authenticate('google', { scope: ['profile', 'email'] }), (req, res) => {});

router.get('/logout', function (req, res, next) {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    req.session.user = undefined;
    res.redirect('/');
  });
});

router.use('/users', require('./users'));
router.use('/categories', require('./categories'));
router.use('/posts', require('./posts'));
router.use('/comments', require('./comments'));

module.exports = router;
