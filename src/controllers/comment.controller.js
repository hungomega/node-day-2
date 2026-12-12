const commentModel = require("../models/comment.model");

function findAll(req, res) {
    const comments = commentModel.findAll();

    res.status(200).json(comments);
}

function findById(req, res) {
    const { id } = req.params; // lấy id từ URL
    const comment = commentModel.findById(id); // Gọi model để tìm bình luận có Id tương ứng

    if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json(comment); // Nếu tìm thấy bình luận thì trả  về client
}

function create(req, res) {
    const data = req.body; // Lấy dữ liệu từ client gửi lên
    const newComment = commentModel.create(data); // Gọi model để tạo bình luận mới

    res.status(201).json(newComment); // Trả về bình luận vừa được tạo
}

function update(req, res) {
    const { id } = req.params; // Lấy id từ URL
    const data = req.body; // Lấy dữ liệu từ client gửi lên
    const updatedComment = commentModel.update(id, data); // Gọi model để cập nhật bình luận

    if (!updatedComment) {
        return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json(updatedComment); // Trả về bình luận vừa được cập nhật
}

function remove(req, res) {
    const { id } = req.params; // Lấy id từ URL
    const isDeleted = commentModel.remove(id); // Gọi model để xoá bình luận

    if (!isDeleted) {
        return res.status(404).json({ message: "Comment not found" });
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
