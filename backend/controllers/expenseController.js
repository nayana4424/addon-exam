const Expense = require("../models/Expense");

const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    const newExpense = new Expense({ title, amount, category, date });
    await newExpense.save();

    res.status(201).json(newExpense);
  } catch (error) {
    res.status(400).json({ message: "Failed to add expense" });
  }
};

const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      { title, amount, category, date },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update expense" });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete expense" });
  }
};

module.exports = { getExpenses, addExpense, updateExpense, deleteExpense };