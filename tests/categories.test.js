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

describe('Categories API - GET routes', () => {
  it('GET /categories should return 200 and an array of categories', async () => {
    const res = await request(app).get('/categories');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /categories/:id should return 200 and a single category for a valid, existing id', async () => {
    const allCategories = await request(app).get('/categories');
    if (allCategories.body.length === 0) {
      return;
    }
    const id = allCategories.body[0]._id;
    const res = await request(app).get(`/categories/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(id);
  });

  it('GET /categories/:id should return 400 for a malformed id', async () => {
    const res = await request(app).get('/categories/not-a-valid-id');
    expect(res.statusCode).toBe(400);
  });

  it('GET /categories/:id should return 404 for a well-formed but non-existent id', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/categories/${fakeId}`);
    expect(res.statusCode).toBe(404);
  });
});
