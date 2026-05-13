import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();

// ─── POST /api/auth/register ──────────────────────────────────────
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'Salasanan on oltava vähintään 8 merkkiä' });
  }

  try {
    // Hajautetaan salasana – saltRounds=10 on hyvä tasapaino turvallisuuden ja nopeuden välillä
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ username, email, passwordHash });
    const saved = await user.save();   // toJSON-transformaatio poistaa passwordHash:n
    res.status(201).json(saved);
  } catch (err) {
    // Duplicate key (11000) = käyttäjätunnus tai sähköposti on jo olemassa
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Käyttäjätunnus tai sähköposti on jo käytössä' });
    }
    res.status(400).json({ error: err.message });
  }
});

// ─── POST /api/auth/login ─────────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  // Tarkistetaan salasana – bcrypt.compare vertaa selväkielistä hajautusarvoon
  const passwordCorrect = user
    ? await bcrypt.compare(password, user.passwordHash)
    : false;

  if (!user || !passwordCorrect) {
    // Sama virheviesti molemmissa tapauksissa – ei paljasteta löytyikö käyttäjä
    return res.status(401).json({ error: 'Virheellinen sähköposti tai salasana' });
  }

  const payload = { userId: user._id, username: user.username };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
});

export default router;