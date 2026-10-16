import express from 'express';
import {
  addPlayer,
  getPlayerById,
  getPlayers,
  removePlayer,
  updatePlayer,
} from '../controllers/playersControllers.js';

const playersRouter = express.Router();

playersRouter.get('/:id', getPlayerById);
playersRouter.get('/', getPlayers);
playersRouter.post('/', addPlayer);
playersRouter.put('/:id', updatePlayer);
playersRouter.delete('/:id', removePlayer);

export default playersRouter;
