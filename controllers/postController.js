const Post = require("../models/Post");

exports.getAll = async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
};

exports.getOne = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.json(post);
};

exports.create = async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json(post);
};

exports.update = async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(post);
};

exports.remove = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted" });
};
