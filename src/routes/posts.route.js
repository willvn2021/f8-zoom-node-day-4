const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");

//GET /api/posts
router.get("/", postController.getAllPosts);

// GET /api/posts/:id
router.get("/:id", postController.getPostById);

// POST /api/posts
router.post("/", postController.createPost);

// PUT /api/posts/:id
router.put("/:id", postController.updatePost);

// DELETE /api/posts/:id
router.delete("/:id", postController.deletePost);

module.exports = router;
