const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");

router.get("/", postController.getAllPosts);
router.get("/new", postController.createPostForm);
router.post("/", postController.createPost);
router.get("/:id", postController.getSinglePost);

module.exports = router;
