const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const { initDb } = require('./data/connect');

const port = process.env.PORT || 3000;

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Connected to DB and listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
