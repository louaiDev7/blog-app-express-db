const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const postRoutes = require("./routes/postRoutes");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo error:", err));

app.use("/posts", postRoutes);

app.get("/", (req, res) => {
  res.redirect("/posts");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
