import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;

// Käynnistetään muistitietokanta ennen testejä
export async function connectTestDB() {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
}

// Poistetaan data testien välissä (puhdas tila joka testille)
export async function clearDB() {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
}

// Suljetaan yhteys kaikkien testien jälkeen
export async function disconnectTestDB() {
  await mongoose.disconnect();
  await mongoServer.stop();
}