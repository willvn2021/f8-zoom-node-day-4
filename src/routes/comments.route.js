const express = require("express");
const router = express.Router();
const commentController = require("../controllers/comment.controller");

// GET /api/comments
router.get("/", commentController.getAllComment);

// GET /api/comments/:id
router.get("/:id", commentController.getCommentById);

// POST /api/comments
router.post("/", commentController.createComment);

// PUT /api/comments/:id
router.put("/:id", commentController.updateComment);

// DELETE /api/comments/:id
router.delete("/:id", commentController.deleteComment);

module.exports = router;
