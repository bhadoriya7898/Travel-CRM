import express from "express";
import {
  changePassword,
  getUsers,
  getUsersByQuery,
  userLogin,
  userLogout,
  userProfileUpdate,
  userRegister,
  userUpdate,
} from "../../controllers/userController/user.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";

export const userRouter = express.Router();

//! Login User(public)
userRouter.post("/login", userLogin);

//! Logout User(private)
userRouter.post("/logout", isLoggedIn, userLogout);

//! Register User(private)
userRouter.post("/register", isLoggedIn, userRegister);

//! Get User(private)
userRouter.get("/get", isLoggedIn, checkUserType, getUsers);

//! Update User By Admin(private)
userRouter.put("/update", isLoggedIn, checkUserType, userUpdate);

//! Update User Profile(private)
userRouter.put("/update/profile", isLoggedIn, userProfileUpdate);

//! Change Password(private)
userRouter.put("/update/change-password", isLoggedIn, changePassword);

//! GET Users By QUERY(private)
userRouter.get("/get/:queryId", isLoggedIn, checkUserType, getUsersByQuery);
