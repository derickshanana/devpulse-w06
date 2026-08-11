// Checks whether a user is logged in by looking at req.session.user,
// which gets set manually in the /google/callback route in app.js.
const isAuthenticated = (req, res, next) => {
  if (req.session.user === undefined) {
    return res.status(401).json('You do not have access.');
  }
  next();
};

module.exports = { isAuthenticated };
