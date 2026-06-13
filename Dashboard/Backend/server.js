const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");

// Models import karo taaki table bane
const Student = require("./models/Student");
const Fee = require("./models/Fee");
const Expense = require("./models/Expense");
const Attendance = require("./models/Attendance");

// Routes import
const studentRoutes = require("./routes/studentRoutes");
const feeRoutes = require("./routes/feeRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes use karo
app.use("/api/students", studentRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/attendance", attendanceRoutes);

// DB sync karo phir server start karo
sequelize.sync({ force: true })
  .then(() => {
    console.log('MySQL connected with Sequelize');
    console.log('All tables synced');
    app.listen(5000, () => {
      console.log("Server running on 5000");
    });
  })
  .catch(err => {
    console.log('DB Sync Error:', err);
  });