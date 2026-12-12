const express = require("express");
const router = express.Router();

const commentController = require("../controllers/comment.controller");

// GET: Lấy tất cả bình luận
router.get("/", commentController.findAll);

// GET: Lấy bình luận theo ID
router.get("/:id", commentController.findById);

// POST: Tạo bình luận mới
router.post("/", commentController.create);

// PUT: Cập nhật bình luận
router.put("/:id", commentController.update);

// DELETE: Xóa bình luận
router.delete("/:id", commentController.remove);

module.exports = router;
