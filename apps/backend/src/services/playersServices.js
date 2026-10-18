import {
  getPlayersModel,
  getPlayerByIdModel,
  createPlayerModel,
  updatePlayerModel,
  removePlayerModel,
} from '../models/playersModel.js';

const createPlayerNotFoundError = () => {
  const error = new Error('Player not found!');
  error.status = 404;

  return error;
};

const createPlayerNotNameError = () => {
  const error = new Error('Please insert the player name.');
  error.status = 400;

  return error;
};

export const getPlayersService = () => {
  return getPlayersModel();
};

export const getPlayerByIdService = (id) => {
  const player = getPlayerByIdModel(id);

  if (!player) {
    throw createPlayerNotFoundError();
  }

  return player;
};

export const createPlayerService = (name) => {
  if (typeof name !== 'string' || name.trim().length === 0) {
    throw createPlayerNotNameError();
  }

  return createPlayerModel(name);
};

export const updatePlayerService = (id, name) => {
  const player = getPlayerByIdModel(id);

  if (!player) {
    throw createPlayerNotFoundError();
  }

  if (typeof name !== 'string' || name.trim().length === 0) {
    throw createPlayerNotNameError();
  }

  return updatePlayerModel(id, name);
};

export const removePlayerService = (id) => {
  const player = removePlayerModel(id);

  if (!player) {
    throw createPlayerNotFoundError();
  }

  return player;
};
