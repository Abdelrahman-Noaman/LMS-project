const express = require('express');
const cors = require('cors'); // 🔥 جديد

const app = express();

app.use(cors()); // 🔥 مهم جدًا
app.use(express.json());

const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});