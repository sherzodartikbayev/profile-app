require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const mainRoute = require("./main.route.js");

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(mainRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  mongoose.connect(process.env.MONGODB_URL);
  console.log("DB connected!");
  console.log(`Server is running on port: ${PORT}`);
});
