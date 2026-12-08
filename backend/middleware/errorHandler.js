module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Internal server error';
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map(e => e.message).join(', ');
  } else if (err.code === 11000) {
    status = 409;
    message = 'Duplicate value. This record already exists.';
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID value';
  }
  res.status(status).json({ success: false, message });
};
