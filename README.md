# 🚀 Node.js - Express REST API

## 📌 Giới thiệu
Dự án xây dựng REST API quản lý **Posts (bài viết)** và **Comments (bình luận)** bằng Node.js và Express.js.

Dữ liệu được lưu trữ bằng các file JSON.

## 🛠️ Công nghệ
- Node.js
- Express.js
- CORS
- JSON Database

## 📂 Cấu trúc dự án

```text
node-day-2/
├── db/             # Lưu dữ liệu JSON
├── src/
│   ├── routes/     # Định nghĩa API
│   ├── controllers/# Xử lý request/response
│   └── models/     # Xử lý dữ liệu
├── util/
│   └── jsonDB.js   # Đọc và ghi JSON
├── server.js       # Khởi chạy server
└── package.json
```

## 🔄 Luồng hoạt động

```text
       🖥️ FRONTEND (FE)
                |
                v
          🛣️ ROUTES
                |
                v
        🎮 CONTROLLER
                |
                v
           ⚙️ MODEL
                |
                v
       🗄️ JSON DATABASE
```

- 🖥️ **Frontend:** Gửi HTTP Request và nhận dữ liệu.
- 🛣️ **Routes:** Điều hướng request đến Controller.
- 🎮 **Controller:** Tiếp nhận request, xử lý và trả response.
- ⚙️ **Model:** Thực hiện các thao tác CRUD.
- 🗄️ **JSON Database:** Lưu trữ và quản lý dữ liệu JSON.

## 🔗 API Endpoints

### 📝 Posts

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/posts` | Lấy tất cả bài viết |
| GET | `/api/posts/:id` | Lấy bài viết theo ID |
| POST | `/api/posts` | Tạo bài viết |
| PUT | `/api/posts/:id` | Cập nhật bài viết |
| DELETE | `/api/posts/:id` | Xóa bài viết |

### 💬 Comments

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/comments` | Lấy tất cả bình luận |
| GET | `/api/comments/:id` | Lấy bình luận theo ID |
| POST | `/api/comments` | Tạo bình luận |
| PUT | `/api/comments/:id` | Cập nhật bình luận |
| DELETE | `/api/comments/:id` | Xóa bình luận |

## ⚙️ Cài đặt và chạy dự án

```bash
# Cài đặt dependencies
npm install

# Khởi chạy server
node server.js
```

🌐 Server: `http://localhost:3000`

## 🌍 CORS
Cho phép truy cập từ:
- `http://localhost:5173`
- `https://hungomega.github.io`

Hỗ trợ các methods: `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`.

## 🧪 Kiểm thử
Sử dụng **Postman** để kiểm tra các chức năng CRUD của Posts và Comments.

---

✨ **Hoàn thành:** Xây dựng REST API với Express.js, tổ chức theo mô hình Routes – Controllers – Models và lưu trữ dữ liệu bằng JSON.
