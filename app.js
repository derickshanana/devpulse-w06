const express = require('express');
const session = require('express-session');
const passport = require('./data/passportConfig');

const app = express();
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Root route - shows whether someone is currently logged in
app.get('/', (req, res) => {
  res.send(
    req.session.user !== undefined
      ? `Logged in as ${req.session.user.displayName || req.session.user.username}`
      : 'Logged Out'
  );
});

// Google calls this route back after the user approves/denies access
app.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/api-docs', session: false }),
  (req, res) => {
    req.session.user = req.user;
    res.redirect('/');
  }
);

app.use('/', require('./routes'));

// Centralized error handling middleware - must be registered last
app.use(errorHandler);

module.exports = app;
