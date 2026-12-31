
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

import { env } from './config/env.js';
import routes from './routes/index.routes.js';
import { notFound } from './middleware/notFound.middleware.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

const allowedOrigins = [
  'https://downbot-gen-ai.vercel.app',
  'https://downbot-gen-ai-bg6c-lwihbj7mw-adi0318s-projects.vercel.app',
];

app.disable('x-powered-by');

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
}));

app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());

app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev', {
  skip: () => env.nodeEnv === 'test',
}));

app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
