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

let nextId = Math.max(...players.map((player) => player.id)) + 1;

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

export const getPlayers = (_req, res) => {
  res.json(players);
};

export const getPlayerById = (req, res) => {
  const player = players.find((player) => player.id === Number(req.params.id));

  if (!player) {
    throw createPlayerNotFoundError();
  }

  res.json(player);
};

export const addPlayer = (req, res) => {
  const name = req.body.name;

  if (typeof name !== 'string' || name.trim().length === 0) {
    throw createPlayerNotNameError();
  }

  const newPlayer = {
    id: nextId++,
    name: name.trim(),
  };

  players.push(newPlayer);

  res.status(201).json(newPlayer);
};

export const updatePlayer = (req, res) => {
  const player = players.find((player) => player.id === Number(req.params.id));
  const name = req.body.name;

  if (!player) {
    throw createPlayerNotFoundError();
  }

  if (typeof name !== 'string' || name.trim().length === 0) {
    throw createPlayerNotNameError();
  }

  player.name = name.trim();

  res.status(200).json(player);
};

export const removePlayer = (req, res) => {
  const player = players.findIndex(
    (player) => player.id === Number(req.params.id),
  );

  if (player === -1) {
    throw createPlayerNotFoundError();
  }

  players.splice(player, 1);

  res.status(200).json({ message: 'Player removed.' });
};
