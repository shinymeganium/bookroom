import "dotenv/config";          // ladataan .env heti alussa
import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import bookRoutes from "./routes/books.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware: JSON-pyyntörunko ja CORS
app.use(cors());
app.use(express.json());

// Reitit
app.use('/api/books', bookRoutes);

// Käynnistys: yhdistä tietokantaan ensin, sitten kuuntele
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend käynnissä: http://localhost:${PORT}`);
  });
});