import jwt from "jsonwebtoken";
import { User } from "../models/User/user.js";

export const isLoggedIn = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET_KEY, async (err, decoded) => {
      if (err) {
        const error = new Error("Invalid token");
        error.status = 498;
        next(error);
      } else {
        const userId = decoded?.user?.id;
        const user = await User.findById(userId).select(
          "firstName email role branch userType company _id"
        );
        if (!user) {
          const error = new Error("User not found");
          error.status = 401;
          return next(error);
        }
        req.userAuth = user;
        next();
      }
    });
  } catch (err) {
    console.log(err);
    const error = new Error("Invalid token");
    error.status = 498;
    next(error);
  }
};
