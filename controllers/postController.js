const Post = require("../models/Posts");

// READ all
exports.getAllPosts = async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.render("index", { posts });
};

// READ one
exports.getSinglePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("post", { post });
};

// SHOW create form
exports.createPostForm = (req, res) => {
  res.render("create");
};

// CREATE
exports.createPost = async (req, res) => {
  await Post.create(req.body);
  res.redirect("/posts");
};


exports.editPostForm = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("edit", { post });
};


exports.updatePost = async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/posts/" + req.params.id);
};


exports.deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.redirect("/posts");
};
