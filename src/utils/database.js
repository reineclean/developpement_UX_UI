import 'dotenv/config';
import mongoose from 'mongoose';

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('La variable MONGODB_URI est absente du fichier .env.');
  }

  await mongoose.connect(uri);
  console.log('Connexion à MongoDB réussie.');
}