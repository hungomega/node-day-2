const postModel = require("../models/post.model");

function findAll(req, res) {
    const posts = postModel.findAll();

    res.status(200).json(posts);
}

function findById(req, res) {
    const { id } = req.params; // lấy id từ URL
    const post = postModel.findById(id); // Gọi model để tìm bái viết có Id tương ứng

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json(post); // Nếu tìm thấy bài viết thì trả  về client
}

function create(req, res) {
    const data = req.body; // Lấy dữ liệu từ client gửi lên
    const newPost = postModel.create(data); // Gọi model để tạo bài viết mới

    res.status(201).json(newPost); // Trả về bài viết vừa được tạo
}

function update(req, res) {
    const { id } = req.params; // Lấy id từ URL
    const data = req.body; // Lấy dữ liệu từ client gửi lên
    const updatedPost = postModel.update(id, data); // Gọi model để cập nhật bài viết

    if (!updatedPost) {
        return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json(updatedPost); // Trả về bài viết vừa được cập nhật
}

function remove(req, res) {
    const { id } = req.params; // Lấy id từ URL
    const isDeleted = postModel.remove(id); // Gọi model để xoá bài viết

    if (!isDeleted) {
        return res.status(404).json({ message: "Post not found" });
    }
    res.status(204).send(); // Trả về thông báo xoá thành công
}
module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
};
