import express from 'express';
import {
  createPlayer,
  getPlayerById,
  getPlayers,
  removePlayer,
  updatePlayer,
} from '../controllers/playersControllers.js';

const playersRouter = express.Router();

playersRouter.get('/', getPlayers);
playersRouter.get('/:id', getPlayerById);
playersRouter.post('/', createPlayer);
playersRouter.put('/:id', updatePlayer);
playersRouter.delete('/:id', removePlayer);

export default playersRouter;
