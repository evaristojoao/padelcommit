import {
  createPlayerService,
  getPlayerByIdService,
  removePlayerService,
  getPlayersService,
  updatePlayerService,
} from '../services/playersServices.js';

export const getPlayers = (_req, res) => {
  const players = getPlayersService();

  res.json(players);
};

export const getPlayerById = (req, res) => {
  const player = getPlayerByIdService(req.params.id);

  res.json(player);
};

export const createPlayer = (req, res) => {
  const name = req.body.name;
  const newPlayer = createPlayerService(name);

  res.status(201).json(newPlayer);
};

export const updatePlayer = (req, res) => {
  const player = updatePlayerService(req.params.id, req.body.name);

  res.status(200).json(player);
};

export const removePlayer = (req, res) => {
  removePlayerService(req.params.id);

  res.status(200).json({ message: 'Player removed.' });
};
