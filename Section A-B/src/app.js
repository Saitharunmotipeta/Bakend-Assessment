import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import candidateRoutes from './routes/candidate.routes.js';
import interviewRoutes from './routes/interview.routes.js';
import { errorHandler } from './utils/errorHandler.js';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => res.json({ message: 'Interview Tracker API is running 🚀' }));
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});


app.use('/api/candidates', candidateRoutes);
app.use('/api/interviews', interviewRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

app.use(errorHandler);

export default app;
