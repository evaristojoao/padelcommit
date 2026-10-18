const errorHandler = function (err, _req, res, _next) {
  const statusCode = err.status || 500;

  console.error(err);

  return res
    .status(statusCode)
    .json({ message: err.message || 'Internal Server Error' });
};

export default errorHandler;
