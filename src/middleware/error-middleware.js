export function errorHandler(err, req, res, next) { // eslint-disable-line
  console.error(err);
  const message = err?.message || 'Internal Server Error';
  res.status(400).json({ message });
}
