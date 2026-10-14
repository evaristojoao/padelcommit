import express from 'express';
import logger from './middlewares/logger.js';
import playersRouter from './routes/players.js';
import errorHandler from './middlewares/errorHandler.js';


const app = express();

app.use(express.json());
app.use(logger);
app.use('/api/players', playersRouter);
app.use(errorHandler);

export default app;
