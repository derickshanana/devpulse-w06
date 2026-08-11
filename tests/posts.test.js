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

describe('Posts API - GET routes', () => {
  it('GET /posts should return 200 and an array of posts', async () => {
    const res = await request(app).get('/posts');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /posts/:id should return 200 and a single post for a valid, existing id', async () => {
    const allPosts = await request(app).get('/posts');
    if (allPosts.body.length === 0) {
      return;
    }
    const id = allPosts.body[0]._id;
    const res = await request(app).get(`/posts/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(id);
  });

  it('GET /posts/:id should return 400 for a malformed id', async () => {
    const res = await request(app).get('/posts/not-a-valid-id');
    expect(res.statusCode).toBe(400);
  });

  it('GET /posts/:id should return 404 for a well-formed but non-existent id', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/posts/${fakeId}`);
    expect(res.statusCode).toBe(404);
  });
});
