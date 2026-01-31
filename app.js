const express = require("express");
const app = express();

const postRoutes = require("./routes/postRoutes");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));

app.use("/posts", postRoutes);

app.get("/", (req, res) => {
  res.redirect("/posts");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
