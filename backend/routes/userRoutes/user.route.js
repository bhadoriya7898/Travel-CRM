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
  getMyProfile,
} from "../../controllers/userController/user.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const userRouter = express.Router();

//! Get My Profile (private)
userRouter.get("/me", isLoggedIn, tenantResolver, getMyProfile);

//! Login User(public)
userRouter.post("/login", userLogin);

//! Logout User(private)
userRouter.post("/logout", isLoggedIn, userLogout);

//! Register User(private)
userRouter.post("/register", isLoggedIn, tenantResolver, userRegister);

//! Get User(private)
userRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getUsers);

//! Update User By Admin(private)
userRouter.put("/update", isLoggedIn, tenantResolver, checkUserType, userUpdate);

//! Update User Profile(private)
userRouter.put("/update/profile", isLoggedIn, userProfileUpdate);

//! Change Password(private)
userRouter.put("/update/change-password", isLoggedIn, changePassword);

//! GET Users By QUERY(private)
userRouter.get("/get/:queryId", isLoggedIn, tenantResolver, checkUserType, getUsersByQuery);
