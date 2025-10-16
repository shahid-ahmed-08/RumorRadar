import mongoose from 'mongoose';

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) return;

  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/satyadoot';
  const options = { autoIndex: true };

  mongoose.connection.on('connected', () => {
    isConnected = true;
  });
  mongoose.connection.on('error', (err) => {
    // eslint-disable-next-line no-console
    console.error('MongoDB connection error:', err);
  });

  await mongoose.connect(mongoUri, options);
}
