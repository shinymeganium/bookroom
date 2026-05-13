import { Router } from 'express';
import Book from '../models/Book.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// GET on avoin – näyttää kaikki kirjat (tai vain omat: Book.find({ owner: req.user.userId }))
router.get('/', async (req, res) => {
  try {
    const books = await Book.find()
      .populate('owner', 'username')   // liitetään omistajan käyttäjänimi
      .sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST – vaatii kirjautumisen
router.post('/', requireAuth, async (req, res) => {
  try {
    const book = new Book({
      ...req.body,
      owner: req.user.userId,   // otetaan omistaja tokenista, ei req.bodystä!
    });
    const saved = await book.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH – vaatii kirjautumisen ja omistajuuden
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Kirjaa ei löydy' });

    if (book.owner.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Ei oikeutta muokata tätä kirjaa' });
    }

    const updated = await Book.findByIdAndUpdate(req.params.id, req.body,
      { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE – vaatii kirjautumisen ja omistajuuden
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Kirjaa ei löydy' });

    if (book.owner.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Ei oikeutta poistaa tätä kirjaa' });
    }

    await book.deleteOne();
    res.json({ message: 'Kirja poistettu', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;