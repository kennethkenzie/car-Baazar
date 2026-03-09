import 'express-async-errors';
import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middlewares/auth';
import routes from './routes/api';

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);
app.use(errorHandler);

export default app;
