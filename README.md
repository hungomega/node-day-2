# 🚀 Node.js - Express REST API

## 📌 1. Giới thiệu dự án

Dự án xây dựng REST API sử dụng **Node.js và Express.js** để quản lý Posts (bài viết) và Comments (bình luận).

Dữ liệu được lưu trữ trực tiếp trong các file JSON thay vì sử dụng hệ quản trị cơ sở dữ liệu như MySQL hoặc MongoDB.

### 🛠️ Công nghệ sử dụng

- 🟢 Node.js
- ⚡ Express.js
- 🌐 CORS
- 📁 File System (`fs`)
- 🛣️ Path (`path`)
- 🗄️ JSON Database

## ⚙️ 2. Cài đặt và chạy dự án

### 📥 Bước 1: Clone repository

```bash
git clone <repository-url>
```

### 📂 Bước 2: Di chuyển vào thư mục dự án

```bash
cd node-day-2
```

### 📦 Bước 3: Cài đặt dependencies

```bash
npm install
```

### ▶️ Bước 4: Khởi chạy server

```bash
node server.js
```

🌐 Server chạy tại: `http://localhost:3000`

## 📁 3. Cấu trúc thư mục

```text
node-day-2/
│
├── db/
│   ├── posts.json
│   └── comments.json
│
├── src/
│   ├── routes/
│   │   ├── index.js
│   │   ├── posts.route.js
│   │   └── comments.route.js
│   │
│   ├── controllers/
│   │   ├── post.controller.js
│   │   └── comment.controller.js
│   │
│   └── models/
│       ├── post.model.js
│       └── comment.model.js
│
├── util/
│   └── jsonDB.js
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## 🔄 4. Luồng hoạt động của hệ thống

Dự án được tổ chức theo mô hình phân chia trách nhiệm giữa các thành phần: Routes, Controllers, Models và JSON Database.

### 📊 Sơ đồ luồng xử lý

```text
             🖥️ FRONTEND (FE)
                   |
                   | HTTP Request
                   v
                🛣️ ROUTES
                   |
                   | Chuyển request đến
                   v
              🎮 CONTROLLER
                   |
                   | Gọi phương thức xử lý dữ liệu
                   v
                 ⚙️ MODEL
                   |
                   | Đọc / Ghi dữ liệu
                   v
             🗄️ JSON DATABASE
                   |
                   | Trả dữ liệu
                   v
                 ⚙️ MODEL
                   |
                   v
              🎮 CONTROLLER
                   |
                   | HTTP Response (JSON)
                   v
             🖥️ FRONTEND (FE)
```

### 📝 Chức năng của từng thành phần

**1. 🖥️ Frontend (FE)**

- Gửi HTTP Request đến Backend thông qua các API.
- Gửi dữ liệu lên server bằng các phương thức GET, POST, PUT, DELETE.
- Nhận kết quả từ Backend và hiển thị dữ liệu cho người dùng.

**2. 🛣️ Routes (`src/routes/`)**

- Tiếp nhận request từ Frontend.
- Xác định request thuộc API nào dựa vào URL và HTTP Method.
- Chuyển request đến Controller tương ứng.

Ví dụ:

```http
GET    /api/posts
GET    /api/posts/:id
POST   /api/posts
PUT    /api/posts/:id
DELETE /api/posts/:id
```

**3. 🎮 Controllers (`src/controllers/`)**

- Tiếp nhận `req` và `res` từ Routes.
- Lấy dữ liệu từ `req.params` và `req.body`.
- Gọi các phương thức tương ứng trong Model.
- Xử lý kết quả và trả HTTP Response về cho Frontend.
- Xử lý các trường hợp không tìm thấy dữ liệu bằng status 404.

**4. ⚙️ Models (`src/models/`)**

- Chứa các phương thức thao tác với dữ liệu.
- Thực hiện các chức năng CRUD: Create, Read, Update, Delete.
- Sử dụng `jsonDB.js` để đọc và ghi dữ liệu.
- Không trực tiếp xử lý HTTP Request hoặc HTTP Response.

**5. 🗄️ JSON Database (`db/` và `util/jsonDB.js`)**

- `posts.json`: Lưu trữ dữ liệu bài viết.
- `comments.json`: Lưu trữ dữ liệu bình luận.
- `jsonDB.js`: Cung cấp hai hàm `loadDB()` và `saveDB()` để đọc và ghi dữ liệu JSON.
- Tự động tạo file JSON và thư mục `db` nếu chưa tồn tại.

### 💡 Ví dụ luồng xử lý khi tạo bài viết

Khi Frontend gửi request:

```http
POST /api/posts
```

📤 Body:

```json
{
  "title": "Bài viết đầu tiên",
  "content": "Đây là nội dung bài viết"
}
```

**Quá trình xử lý:**

1. 🖥️ Frontend gửi request POST đến `/api/posts`.
2. 🛣️ Routes nhận request và chuyển đến `post.controller.js`.
3. 🎮 Controller lấy dữ liệu từ `req.body` và gọi Model.
4. ⚙️ Model tạo bài viết mới, sinh ID và thời gian tạo.
5. 🗄️ Model sử dụng `saveDB()` để lưu dữ liệu vào `posts.json`.
6. 🎮 Controller nhận kết quả và trả response với status `201 Created`.
7. 🖥️ Frontend nhận dữ liệu bài viết vừa được tạo.

## 🔗 5. Các API được xây dựng

🌐 **Base URL:**

```text
http://localhost:3000/api
```

### 📝 Posts API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/posts` | 📋 Lấy tất cả bài viết |
| GET | `/posts/:id` | 🔍 Lấy bài viết theo ID |
| POST | `/posts` | ➕ Tạo bài viết mới |
| PUT | `/posts/:id` | ✏️ Cập nhật bài viết |
| DELETE | `/posts/:id` | 🗑️ Xóa bài viết |

📤 **Dữ liệu tạo bài viết:**

```json
{
  "title": "Tiêu đề bài viết",
  "content": "Nội dung bài viết"
}
```

📥 **Thông tin bài viết trả về:**

```json
{
  "id": "123456789",
  "title": "Tiêu đề bài viết",
  "content": "Nội dung bài viết",
  "createdAt": "2026-12-13T00:00:00.000Z"
}
```

### 💬 Comments API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/comments` | 📋 Lấy tất cả bình luận |
| GET | `/comments/:id` | 🔍 Lấy bình luận theo ID |
| POST | `/comments` | ➕ Tạo bình luận mới |
| PUT | `/comments/:id` | ✏️ Cập nhật bình luận |
| DELETE | `/comments/:id` | 🗑️ Xóa bình luận |

📤 **Dữ liệu tạo bình luận:**

```json
{
  "postId": "123456789",
  "content": "Bài viết rất hay!"
}
```

📥 **Thông tin bình luận trả về:**

```json
{
  "id": "987654321",
  "postId": "123456789",
  "content": "Bài viết rất hay!",
  "createdAt": "2026-12-13T00:00:00.000Z"
}
```

## 📡 6. HTTP Status Codes

| Status | Ý nghĩa |
|---|---|
| 200 | ✅ Request thành công |
| 201 | 🎉 Tạo tài nguyên thành công |
| 204 | 🗑️ Xóa tài nguyên thành công, không có response body |
| 404 | ❌ Không tìm thấy tài nguyên |

## 🌍 7. CORS Configuration

Dự án sử dụng middleware `cors` để cho phép Frontend truy cập API từ các origins được cấu hình.

### ✅ Các origins được cho phép

```text
http://localhost:5173
https://hungomega.github.io
```

### 🔓 Các HTTP Methods được cho phép

```text
GET, POST, PUT, DELETE, OPTIONS
```

Middleware CORS tự động xử lý preflight request (OPTIONS).

## 🧪 8. Kiểm thử API

Các API được kiểm thử bằng **Postman** với những chức năng:

- 📋 Lấy danh sách Posts và Comments.
- 🔍 Lấy chi tiết tài nguyên theo ID.
- ➕ Tạo mới Posts và Comments.
- ✏️ Cập nhật Posts và Comments.
- 🗑️ Xóa Posts và Comments.
- ❌ Kiểm tra các trường hợp không tìm thấy dữ liệu (404).
- 💾 Kiểm tra dữ liệu được lưu vào các file JSON.

---

## 🎯 Kết quả

Hoàn thành REST API quản lý Posts và Comments bằng Node.js và Express.js, áp dụng mô hình phân chia **Routes – Controllers – Models** và lưu trữ dữ liệu bằng **JSON Database**.
