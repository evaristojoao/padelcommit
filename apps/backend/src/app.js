import express from 'express';

const app = express();
const logger = function (req, _res, next) {
  console.log(req.method, req.originalUrl);
  next();
};

app.use(express.json());
app.use(logger);

export default app;
