const express = require("express");
const router = express.Router();

const postController = require("../controllers/post.controller");

// GET: Lấy tất cả bài viết
router.get("/", postController.findAll);

// GET: Lấy bài viết theo ID
router.get("/:id", postController.findById);

// POST: Tạo bài viết mới
router.post("/", postController.create);

// PUT: Cập nhật bài viết
router.put("/:id", postController.update);

// DELETE: Xóa bài viết
router.delete("/:id", postController.remove);

module.exports = router;
