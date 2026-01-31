import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import connectDB from './config/db';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';
import authRoutes from './routes/auth';
import resourceRoutes from './routes/resources';
import requestRoutes from './routes/requests';

const app = express();

connectDB()
  .then(() => {
    app.use(
      cors({
        origin: env.FRONTEND_ORIGIN,
        credentials: true,
      })
    );
    app.use(cookieParser());
    app.use(express.json({ limit: '10kb' }));

    app.use('/api/auth', authRoutes);
    app.use('/api/resources', resourceRoutes);
    app.use('/api/requests', requestRoutes);

    app.get('/api/health', (_req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    app.use(notFound);
    app.use(errorHandler);

    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT} (${env.NODE_ENV})`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
