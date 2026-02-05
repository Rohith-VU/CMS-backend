
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const courseRoutes = require("./routes/courseRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/courses", courseRoutes);

app.listen(10000, () => console.log("Server running on port 5000"));
