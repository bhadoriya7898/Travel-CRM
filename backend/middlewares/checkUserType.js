export const checkUserType = async (req, res, next) => {
  const isAdminOrManager =
    req?.userAuth?.userType === "admin" ||
    req?.userAuth?.userType === "manager";
  if (!isAdminOrManager) {
    next(new Error("Unauthorized !"));
  }
  next();
};
