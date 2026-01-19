import jwt from "jsonwebtoken";

export const verifyThirdParty = async (req, res, next) => {
  try {
    const token = req.headers["x-api-token"];
    if (!token) {
      const err = new Error("Authorization failed !");
      next(err);
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.userAuth = decodedToken;
    next();
  } catch (error) {
    console.log(error);
    const err = new Error(error.message);
    next(err);
  }
};
