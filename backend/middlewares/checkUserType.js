export const checkUserType = (arg1, arg2, arg3) => {
  // Check if used as direct middleware (req, res, next)
  if (arg1 && arg2 && typeof arg3 === "function") {
    const req = arg1;
    const res = arg2;
    const next = arg3;
    
    // Default logic: Admin, SuperAdmin, or Manager
    const allowed = ["admin", "superAdmin", "manager"];
    if (!req?.userAuth?.userType || !allowed.includes(req.userAuth.userType)) {
      return next(new Error("Unauthorized !"));
    }
    return next();
  } else {
    // Factory usage: arg1 = ["superAdmin", ...]
    const allowedRoles = arg1 || [];
    return (req, res, next) => {
      if (!req?.userAuth?.userType || !allowedRoles.includes(req.userAuth.userType)) {
        return next(new Error("Unauthorized !"));
      }
      next();
    };
  }
};
