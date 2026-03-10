const request = require('supertest');
const app = require('../src/app');

describe('API Tests', () => {
  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /users returns array', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /users creates user', async () => {
    const res = await request(app).post('/users').send({ name: 'Charlie' });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('Charlie');
  });

  test('POST /users without name returns 400', async () => {
    const res = await request(app).post('/users').send({});
    expect(res.statusCode).toBe(400);
  });
});