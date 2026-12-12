// File jsonDB.js: Quản lý việc đọc và ghi dữ liệu vào các file JSON.
// loadDB(): Đọc dữ liệu từ file JSON và trả về mảng JavaScript.
// saveDB(): Lưu dữ liệu JavaScript vào file JSON.
// Giúp các Model thao tác với dữ liệu mà không cần sử dụng database.
const fs = require("fs");
const path = require("path");

// Đọc dữ liệu từ file JSON
function loadDB(resourceName) {
    const dbPath = path.join(__dirname, "../db", `${resourceName}.json`);

    if (!fs.existsSync(dbPath)) {
        fs.mkdirSync(path.dirname(dbPath), { recursive: true });
        fs.writeFileSync(dbPath, "[]", "utf8");
        return [];
    }

    try {
        const data = fs.readFileSync(dbPath, "utf8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Ghi dữ liệu vào file JSON
function saveDB(resourceName, data) {
    const dbPath = path.join(__dirname, "../db", `${resourceName}.json`);

    fs.mkdirSync(path.dirname(dbPath), { recursive: true });

    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf8");
}

module.exports = { loadDB, saveDB };
