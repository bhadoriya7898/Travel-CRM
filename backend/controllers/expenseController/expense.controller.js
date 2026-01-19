import asyncHandler from "express-async-handler";
import { Expense } from "../../models/Expense/expense.js";

export const addExpense = asyncHandler(async (req, res) => {
  const { branch } = req.body;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const countExpensesInBranch = (await Expense.find({ branch })).length;

  const expense = await Expense.create(req.body);

  const updatedExpense = await Expense.findByIdAndUpdate(
    expense._id,
    {
      $inc: {
        count: countExpensesInBranch,
      },
    },
    { new: true, runValidators: true }
  );

  if (!expense) {
    throw new Error("Failed to add expense !");
  }
  res.status(201).json({
    success: true,
    message: "Expense added successfully !",
    expense: updatedExpense,
  });
});

export const editExpense = asyncHandler(async (req, res) => {
  const { _id } = req.body;

  const expense = await Expense.findByIdAndUpdate(_id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!expense) {
    throw new Error("Failed to update expense !");
  }

  res.status(201).json({
    success: true,
    message: "Expense updated successfully !",
    expense,
  });
});

export const getExpenses = asyncHandler(async (req, res) => {
  if (req?.userAuth?.userType === "admin") {
    const expenses = await Expense.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All expenses fetched successfully !",
      expenses,
    });
  } else {
    const branch = req.userAuth?.branch;
    const expenses = Expense.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All expenses fetched successfully !",
      expenses,
    });
  }
});
