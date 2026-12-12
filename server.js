const express = require("express"); // Import Express để xây dựng server
const cors = require("cors"); // Import middleware CORS để xử lý truy cập khác origin
const apiRoutes = require("./src/routes"); // Import Router tổng

const app = express(); // Khởi tạo ứng dụng Express

// Middleware đọc và phân tích dữ liệu JSON từ request body
app.use(express.json());

// Cấu hình các origin được phép truy cập API
const allowedOrigins = ["http://localhost:5173", "https://hungomega.github.io"];

const corsOptions = {
    origin: allowedOrigins, // Chỉ cho phép 2 origin trên
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // Các HTTP method được phép
    optionsSuccessStatus: 200, // Trả về status 200 cho preflight OPTIONS
};

app.use(cors(corsOptions)); // Đăng ký middleware CORS

// Kết nối API Routes
app.use("/api", apiRoutes);

const port = 3000;

app.get("/", (req, res) => {
    res.send("Hello World! My Node.js Server");
});

async function startServer() {
    try {
        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    } catch (err) {
        console.log("Server Error:", err.message);
    }
}

startServer();
