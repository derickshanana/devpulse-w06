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

describe('Comments API - GET routes', () => {
  it('GET /comments should return 200 and an array of comments', async () => {
    const res = await request(app).get('/comments');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /comments/:id should return 200 and a single comment for a valid, existing id', async () => {
    const allComments = await request(app).get('/comments');
    if (allComments.body.length === 0) {
      return;
    }
    const id = allComments.body[0]._id;
    const res = await request(app).get(`/comments/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(id);
  });

  it('GET /comments/:id should return 400 for a malformed id', async () => {
    const res = await request(app).get('/comments/not-a-valid-id');
    expect(res.statusCode).toBe(400);
  });

  it('GET /comments/:id should return 404 for a well-formed but non-existent id', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/comments/${fakeId}`);
    expect(res.statusCode).toBe(404);
  });
});
