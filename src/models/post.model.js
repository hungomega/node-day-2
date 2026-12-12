const { loadDB, saveDB } = require("../../util/jsonDB");

function findAll() {
    return loadDB("posts");
}

function findById(id) {
    const posts = loadDB("posts"); // lấy dữ liệu từ file JSON và chuyển thành mảng JavaScript
    return posts.find((post) => post.id === id);
}

function create(post) {
    const posts = loadDB("posts"); // lấy dữ liệu từ file JSON và chuyển thành mảng JavaScript
    const newPost = {
        id: Date.now().toString(),
        title: post.title,
        content: post.content,
        createdAt: new Date().toISOString(),
    }; // tạo một đối tượng bài viết mới với id là timestamp hiện tại
    posts.push(newPost);
    saveDB("posts", posts);
    return newPost;
}

function update(id, data) {
    const posts = loadDB("posts");

    const index = posts.findIndex((post) => post.id === id);

    if (index === -1) {
        return null;
    }

    posts[index] = {
        ...posts[index],
        title: data.title,
        content: data.content,
    };
    saveDB("posts", posts);
    return posts[index];
}

function remove(id) {
    const posts = loadDB("posts");

    const index = posts.findIndex((post) => post.id === id);

    if (index === -1) {
        return false;
    }

    posts.splice(index, 1); // xoá bài viết tại  vị trí index trong mảng posts

    saveDB("posts", posts);

    return true;
}
module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
};
