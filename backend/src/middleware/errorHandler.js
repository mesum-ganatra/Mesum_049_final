// Answers in JSON when a route does not exist or something goes wrong

function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' });
}

// Express knows this is an error handler because it has 4 parameters
function errorHandler(err, req, res, next) {
  // Errors from reading the request body, such as broken JSON
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: 'Invalid request body' });
  }
  console.error(err); // details stay in the server log only
  res.status(500).json({ message: 'Something went wrong on the server' });
}

module.exports = { notFound, errorHandler };
