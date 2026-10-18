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

export const getPlayersModel = () => players;

export const getPlayerByIdModel = (id) => {
  const player = players.find((player) => player.id === Number(id));

  if (!player) {
    return null;
  }

  return player;
};

export const createPlayerModel = (name) => {
  const newPlayer = {
    id: nextId++,
    name: name.trim(),
  };

  players.push(newPlayer);

  return newPlayer;
};

export const updatePlayerModel = (id, name) => {
  const player = players.find((player) => player.id === Number(id));

  if (!player) {
    return null;
  }

  player.name = name.trim();

  return player;
};

export const removePlayerModel = (id) => {
  const playerIndex = players.findIndex((player) => player.id === Number(id));

  if (playerIndex === -1) {
    return null;
  }

  const [removedPlayer] = players.splice(playerIndex, 1);

  return removedPlayer;
};
