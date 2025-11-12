// tests/bugRoutes.test.js
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../server.js'; // Make sure this exports your Express app
import Bug from '../models/Bug.js';
import dotenv from 'dotenv';

dotenv.config();

// Use a separate collection for testing
const TEST_COLLECTION = 'bugs_test';

beforeAll(async () => {
  // Connect to MongoDB Atlas
  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

afterAll(async () => {
  // Disconnect after all tests
  await mongoose.connection.close();
});

beforeEach(async () => {
  // Ensure the test collection is empty before each test
  await Bug.deleteMany({});
});

describe('Bug API', () => {
  it('should create a bug', async () => {
    const res = await request(app)
      .post('/api/bugs')
      .send({ title: 'Sample Bug', description: 'Test description' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Sample Bug');
    expect(res.body.description).toBe('Test description');
  });

  it('should fetch all bugs', async () => {
    // Create multiple bugs in test collection
    await Bug.create({ title: 'Bug 1', description: 'Desc 1' });
    await Bug.create({ title: 'Bug 2', description: 'Desc 2' });

    const res = await request(app).get('/api/bugs');

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body[0].title).toBe('Bug 1');
    expect(res.body[1].title).toBe('Bug 2');
  });

  it('should fetch a bug by id', async () => {
    const bug = await Bug.create({ title: 'Bug GET', description: 'Desc GET' });

    const res = await request(app).get(`/api/bugs/${bug._id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Bug GET');
    expect(res.body.description).toBe('Desc GET');
  });

  it('should update a bug', async () => {
    const bug = await Bug.create({ title: 'Old Title', description: 'Old Desc' });

    const res = await request(app)
      .put(`/api/bugs/${bug._id}`)
      .send({ title: 'New Title', description: 'New Desc' });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('New Title');
    expect(res.body.description).toBe('New Desc');
  });

  it('should delete a bug', async () => {
    const bug = await Bug.create({ title: 'Bug To Delete', description: 'Desc' });

    const res = await request(app).delete(`/api/bugs/${bug._id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Bug deleted');

    // Ensure it was deleted
    const deleted = await Bug.findById(bug._id);
    expect(deleted).toBeNull();
  });
});
