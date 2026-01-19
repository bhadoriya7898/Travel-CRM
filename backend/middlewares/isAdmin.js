export const isAdmin = (req, res, next) => {
  const userType = req?.userAuth?.userType;
  if (userType !== "admin") {
    next(new Error("Unauthorized !"));
  }
  next();
};
