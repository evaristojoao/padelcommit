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

app.get('/api/players/:id', (req, res) => {
  const player = players.find((player) => player.id === Number(req.params.id));

  if (!player) {
    return res.status(404).send('Player not found'); 
  }

  res.json(player);
});
