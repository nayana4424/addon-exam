const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const expenseRoutes = require("./routes/expenseRoutes");

const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenseRoutes);

mongoose.connect("mongodb+srv://nayana:admin123@cluster0.l0s4q.mongodb.net/expensetracker?appName=Cluster0")
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () => {
      console.log("Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });