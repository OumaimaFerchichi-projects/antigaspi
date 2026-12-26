import 'dotenv/config';
import express from 'express';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
  res.json({ message: 'API AntiGaspi en marche' });
});

await connectDB();

app.listen(PORT, (error) => {
  if (error) {
    console.error('Erreur serveur :', error.message);
    process.exit(1);
  }
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});