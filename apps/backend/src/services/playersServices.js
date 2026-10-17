const players = [
  {
    id: 1,
    name: 'João',
  },
  {
    id: 2,
    name: 'Miguel',
  },
];

const createPlayerNotFoundError = () => {
  const error = new Error('Player not found!');
  error.status = 404;

  return error;
};

let nextId = Math.max(...players.map((player) => player.id)) + 1;

const createPlayerNotNameError = () => {
  const error = new Error('Please insert the player name.');
  error.status = 400;

  return error;
};

export const getPlayersService = () => { return players };

export const getPlayerByIdService = (id) => {
  const player = players.find((player) => player.id === Number(id));

  if (!player) {
    throw createPlayerNotFoundError();
  }

  return player;
};

export const createPlayerService = (name) => {
  if (typeof name !== 'string' || name.trim().length === 0) {
    throw createPlayerNotNameError();
  }

  const newPlayer = {
    id: nextId++,
    name: name.trim(),
  };

  players.push(newPlayer);

  return newPlayer;
};

export const updatePlayerService = (id, name) => {
  const player = players.find((player) => player.id === Number(id));

  if (!player) {
    throw createPlayerNotFoundError();
  }

  if (typeof name !== 'string' || name.trim().length === 0) {
    throw createPlayerNotNameError();
  }

  player.name = name.trim();

  return player;
};

export const removePlayerService = (id) => {
  const player = players.findIndex((player) => player.id === Number(id));

  if (player === -1) {
    throw createPlayerNotFoundError();
  }

  players.splice(player, 1);

  return players;
};
