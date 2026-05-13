import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { connectTestDB, clearDB, disconnectTestDB } from './testHelper.js';

beforeAll(async () => { await connectTestDB(); });
afterEach(async () => { await clearDB(); });
afterAll(async () => { await disconnectTestDB(); });

describe('POST /api/auth/register', () => {

  it('rekisteröi uuden käyttäjän ja palauttaa käyttäjäobjektin', async () => {
    const newUser = { username: 'matti', email: 'matti@test.com', password: 'salasana123' };

    const res = await request(app)
      .post('/api/auth/register')
      .send(newUser)
      .expect(201);

    expect(res.body.username).toBe('matti');
    expect(res.body.email).toBe('matti@test.com');
    expect(res.body.passwordHash).toBeUndefined();
  });

  it('hylkää lyhyen salasanan (alle 8 merkkiä)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testi', email: 't@t.com', password: 'lyhyt' })
      .expect(400);

    expect(res.body.error).toMatch(/vähintään 8 merkkiä/);
  });

  it('hylkää duplikaattisähköpostin', async () => {
    const user = { username: 'matti', email: 'sama@test.com', password: 'salasana123' };
    await request(app).post('/api/auth/register').send(user);

    const res = await request(app)
      .post('/api/auth/register')
      .send({ ...user, username: 'toinen' })
      .expect(409);

    expect(res.body.error).toMatch(/jo käytössä/);
  });
});

describe('POST /api/auth/login', () => {

  it('palauttaa JWT-tokenin oikeilla tunnuksilla', async () => {
    await request(app).post('/api/auth/register')
      .send({ username: 'matti', email: 'matti@test.com', password: 'salasana123' });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'matti@test.com', password: 'salasana123' })
      .expect(200);

    expect(res.body.token).toBeDefined();
    expect(typeof res.body.token).toBe('string');
    expect(res.body.user.username).toBe('matti');
  });

  it('hylkää väärän salasanan', async () => {
    await request(app).post('/api/auth/register')
      .send({ username: 'matti', email: 'matti@test.com', password: 'salasana123' });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'matti@test.com', password: 'vaarasalasana' })
      .expect(401);

    expect(res.body.error).toMatch(/Virheellinen/);
  });
});