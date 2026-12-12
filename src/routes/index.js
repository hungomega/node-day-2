const express = require("express");
const router = express.Router();

const commentRoutes = require("./comments.route");
const postRoutes = require("./posts.route");

// Định nghĩa các route cho bình luận
router.use("/comments", commentRoutes);
router.use("/posts", postRoutes);

module.exports = router; // Xuất router để sử dụng trong server.js