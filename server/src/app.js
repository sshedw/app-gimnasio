import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import routineRoutes from './routes/routine.routes.js';
import progressRoutes from './routes/progress.routes.js';
import analyticsRouters from './routes/analytics.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.set('port', process.env.PORT);
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/profile', userRoutes);
app.use('/api/routine', routineRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/analytics', analyticsRouters);



export default app;