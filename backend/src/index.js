import express from 'express';
import cors from 'cors';
import { initializeDatabaseAsync as initializeDatabase } from './db/database.js';
import apiRoutes from './routes/api.js';

const app = express();
const PORT = process.env.PORT || 3001;

async function startServer() {
  try {
    await initializeDatabase();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }

  app.use(cors());
  app.use(express.json());

  app.use('/api', apiRoutes);

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  app.listen(PORT, () => {
    console.log(`Coy Discover Backend running on http://localhost:${PORT}`);
  });
}

startServer();