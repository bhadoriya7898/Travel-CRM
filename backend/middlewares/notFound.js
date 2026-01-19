export const notFound = (req, res, next) => {
  next(new Error(`No route found for ${req.url}`));
};
