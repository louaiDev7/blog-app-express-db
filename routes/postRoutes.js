const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");

router.get("/", postController.getAllPosts);
router.get("/new", postController.createPostForm);
router.post("/", postController.createPost);

router.get("/:id", postController.getSinglePost);
router.get("/:id/edit", postController.editPostForm);
router.post("/:id/update", postController.updatePost);
router.post("/:id/delete", postController.deletePost);

module.exports = router;
