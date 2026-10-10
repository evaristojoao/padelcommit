import app from './app.js';

const port = 3000;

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

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

let nextId = Math.max(...players.map((player) => player.id)) + 1;

app.get('/api/players/:id', (req, res) => {
  const player = players.find((player) => player.id === Number(req.params.id));

  if (!player) {
    return res.status(404).json('Player not found.');
  }

  res.json(player);
});

app.get('/api/players', (_req, res) => {
  res.json(players);
});

app.post('/api/players', (req, res) => {
  const name = req.body.name;

  if (typeof name !== 'string' || name.trim().length === 0 ) {
    return res.status(400).json({ message: 'Please insert the name.' });
  }

  const newPlayer = {
    id: nextId++,
    name: name.trim(),
  };

  players.push(newPlayer);

  res.status(201).json(newPlayer);
});

app.put('/api/players/:id', (req, res) => {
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

app.delete('/api/players/:id', (req, res) => {
  const player = players.findIndex(
    (player) => player.id === Number(req.params.id),
  );

  if (player === -1) {
    return res.status(404).json({ message: 'Player not found.' });
  }
  players.splice(player, 1);
  return res.status(200).json({ message: 'Player removed.' });
});
