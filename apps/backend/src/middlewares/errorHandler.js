// Receber o erro.
// Registar o erro no terminal com console.error().
// Devolver uma resposta JSON com uma mensagem de erro.
// Usar um status HTTP adequado, ou 500 Internal Server Error como valor padrão.
// Tem de ser registado depois dos endpoints no app.js.

const errorHandler = function (err, _req, res, _next) {
  console.error(err);
  res.status(500).json({ message: 'BROKEN!!!' });
};

export default errorHandler;
