const { loadDB, saveDB } = require("../../util/jsonDB");

function findAll() {
    return loadDB("comments");
}

function findById(id) {
    const comments = loadDB("comments");
    return comments.find((comment) => comment.id === id);
}
function create(comment) {
    // Đọc toàn bộ dữ liệu comments từ file comments.json
    const comments = loadDB("comments");

    // Tạo một đối tượng comment mới
    const newComment = {
        id: Date.now().toString(), // Tạo ID tự động dựa trên thời gian hiện tại
        postId: comment.postId, // Lấy ID của bài viết mà comment thuộc về
        content: comment.content, // Lấy nội dung bình luận
        createdAt: new Date().toISOString(), // Lấy thời gian tạo comment
    };

    // Thêm comment mới vào mảng comments
    comments.push(newComment);
    // Lưu danh sách comments mới vào file comments.json
    saveDB("comments", comments);
    // Trả về comment vừa được tạo
    return newComment;
}

// Hàm cập nhật comment theo ID
function update(id, data) {
    const comments = loadDB("comments");

    // Tìm vị trí của comment cần cập nhật trong mảng
    const index = comments.findIndex((comment) => comment.id === id);

    // Nếu không tìm thấy comment thì trả về null
    if (index === -1) {
        return null;
    }

    // Thay thế comment cũ bằng comment mới
    comments[index] = {
        ...comments[index], // Giữ lại các thuộc tính cũ của comment
        content: data.content, // Cập nhật nội dung bình luận
    };

    // Lưu danh sách comments sau khi cập nhật vào file JSON
    saveDB("comments", comments);

    // Trả về comment vừa được cập nhật
    return comments[index];
}

function remove(id) {
    const comments = loadDB("comments");

    const index = comments.findIndex((comment) => comment.id === id);

    if (index === -1) {
        return false;
    }

    // Xóa 1 comment tại vị trí index trong mảng comments
    comments.splice(index, 1);
    // Lưu danh sách comments sau khi xóa vào file comments.json
    saveDB("comments", comments);
    // Trả về true để thông báo xóa comment thành công
    return true;
}
module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
};
