const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["Food", "Travel", "Bills", "Shopping", "Other"],
  },
  date: {
    type: Date,
    required: true,
  },
});

module.exports = mongoose.model("Expense", expenseSchema);