let posts = [];
let id = 1;

exports.getAllPosts = (req, res) => {
  res.render("index", { posts });
};

exports.getSinglePost = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render("post", { post });
};

exports.createPostForm = (req, res) => {
  res.render("create");
};

exports.createPost = (req, res) => {
  const { title, content } = req.body;

  posts.push({
    id: id++,
    title,
    content
  });

  res.redirect("/posts");
};
