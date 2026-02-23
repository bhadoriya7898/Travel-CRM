import jwt from "jsonwebtoken";
import { User } from "../models/User/user.js";

export const verifyThirdParty = async (req, res, next) => {
  try {
    const token = req.headers["x-api-token"];
    if (!token) {
      const err = new Error("Authorization failed !");
      next(err);
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    
    if (!decodedToken.company && decodedToken.userId) {
      const user = await User.findById(decodedToken.userId).select("company");
      if (user) {
        decodedToken.company = user.company;
      }
    }

    req.userAuth = decodedToken;
    next();
  } catch (error) {
    console.log(error);
    const err = new Error(error.message);
    next(err);
  }
};
