import express from 'express';

const playersRouter = express.Router();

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

playersRouter.get('/:id', (req, res) => {
  const player = players.find((player) => player.id === Number(req.params.id));

  if (!player) {
    const error = new Error('Player not found.');
    error.status = 404;

    throw error;
  }

  res.json(player);
});

playersRouter.get('/', (_req, res) => {
  res.json(players);
});

playersRouter.post('/', (req, res) => {
  const name = req.body.name;

  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ message: 'Please insert the name.' });
  }

  const newPlayer = {
    id: nextId++,
    name: name.trim(),
  };

  players.push(newPlayer);

  res.status(201).json(newPlayer);
});

playersRouter.put('/:id', (req, res) => {
  const player = players.find((player) => player.id === Number(req.params.id));
  const name = req.body.name;

  if (!player) {
    return res.status(404).json({ message: 'Player not found.' });
  }

  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ message: 'Please insert the name.' });
  }

  player.name = name.trim();

  res.status(200).json(player);
});

playersRouter.delete('/:id', (req, res) => {
  const player = players.findIndex(
    (player) => player.id === Number(req.params.id),
  );

  if (player === -1) {
    return res.status(404).json({ message: 'Player not found.' });
  }
  players.splice(player, 1);
  return res.status(200).json({ message: 'Player removed.' });
});

export default playersRouter;
