import app from './app.js';
import { connectDB } from './db.js';

const PORT = process.env.PORT || 3001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Tietokantayhteys epäonnistui:', err.message);
  process.exit(1);
});