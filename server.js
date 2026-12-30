const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/studentDB")
  .then(() => console.log("Connected to MongoDB (studentDB)"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/students", studentRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
