// 1. استدعاء المكتبات اللي نزلناها
const express = require('express');
const cors = require('cors');

// 2. عمل نسخة (Instance) من سيرفر Express
const app = express();

// 3. تحديد رقم الباب (Port) اللي السيرفر هيسمع عليه
const PORT = 3000;

// 4. إعداد الـ Middlewares
app.use(cors());
app.use(express.json());

// ================= Stage 1: Front Door =================

// 1. GET / - الصفحة الرئيسية للـ API
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Welcome to the Task Manager API",
    version: "1.0.0",
    status: "Active"
  });
});

// 2. GET /health - للتحقق من سلامة تشغيل السيرفر
app.get('/health', (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime() // بيرجع الوقت بالسواني اللي السيرفر شغاله من ساعتها
  });
});

// 5. تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});