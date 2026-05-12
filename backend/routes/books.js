import { Router } from "express";
import Book from "../models/Book.js";

const router = Router();

// ─── GET /api/books ────────────────────────────────────────────
// Palauttaa kaikki kirjat uusimmasta vanhimpaan
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── POST /api/books ───────────────────────────────────────────
// Luo uuden kirjan req.body-datasta
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    const saved = await book.save();   // Mongoose validoi ennen tallennusta
    res.status(201).json(saved);
  }
  catch (err) {
    // 400 Bad Request: validointivirhe (puuttuva kenttä tms.)
    res.status(400).json({ error: err.message });
  }
});

// ─── PATCH /api/books/:id ──────────────────────────────────────
// Päivittää yhden kirjan (esim. read-kentän)
router.patch("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }  // new: palauta päivitetty versio
    );
    if (!book)
      return res.status(404).json({ error: "Kirjaa ei löydy" });

    res.json(book);
  }
  catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ─── DELETE /api/books/:id ─────────────────────────────────────
// Poistaa kirjan id:n perusteella
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book)
      return res.status(404).json({ error: "Kirjaa ei löydy" });

    res.json({ message: "Kirja poistettu", id: req.params.id });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;