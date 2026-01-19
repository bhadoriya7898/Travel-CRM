export const globalErrorHandler = (err, req, res, next) => {
  const status = err?.status || 500;
  const message = err?.message || "Internal Server Error !";
  const stack = err?.stack;
  const errorObj = {
    message,
    status,
    stack,
  };
  if (err.issues) {
    errorObj.issues = err.issues;
  }
  res.status(status).json(errorObj);
};
