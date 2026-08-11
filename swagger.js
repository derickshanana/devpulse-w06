const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'DevPulse Social Blogging API',
    description:
      'CSE 341 Final Project - Social blogging platform API. Week 06: all four collections (Users, Categories, Posts, Comments) with full CRUD, validation, error handling, and Google OAuth-protected write routes.'
  },
  host: 'devpulse-w06.onrender.com',
  schemes: ['https']
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);
