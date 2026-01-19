import express from "express";
import {
  addExpense,
  editExpense,
  getExpenses,
} from "../../controllers/expenseController/expense.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";

export const expenseRouter = express.Router();

//! Get Expense(private)
expenseRouter.get("/get", isLoggedIn, checkUserType, getExpenses);

//! Update Expense(private)
expenseRouter.put("/update", isLoggedIn, checkUserType, editExpense);

//! Add Expense(private)
expenseRouter.post("/create", isLoggedIn, checkUserType, addExpense);
