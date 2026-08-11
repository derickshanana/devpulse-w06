const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config();
const app = require('../app');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Users API - GET routes', () => {
  it('GET /users should return 200 and an array of users', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /users/:id should return 200 and a single user for a valid, existing id', async () => {
    const allUsers = await request(app).get('/users');
    if (allUsers.body.length === 0) {
      return; // nothing to test against if the collection is empty
    }
    const id = allUsers.body[0]._id;
    const res = await request(app).get(`/users/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(id);
  });

  it('GET /users/:id should return 400 for a malformed id', async () => {
    const res = await request(app).get('/users/not-a-valid-id');
    expect(res.statusCode).toBe(400);
  });

  it('GET /users/:id should return 404 for a well-formed but non-existent id', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/users/${fakeId}`);
    expect(res.statusCode).toBe(404);
  });
});
