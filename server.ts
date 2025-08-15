// src/server.ts
import express from 'express';
import v1Router from './router/router'; // Đảm bảo đường dẫn đúng với cấu trúc thư mục của bạn

const app = express();

// Gắn router vào app chính
app.use('/v1', v1Router); // <-- Đây là nơi thực sự áp dụng prefix /v1

// Route mặc định
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});