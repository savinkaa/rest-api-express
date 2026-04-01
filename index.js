const express = require('express');
const cors = require('cors');

// Import routes
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Pengganti body-parser, lebih modern dan bawaan express

// Route Utama
// Jika di sini '/api/users', maka di userRoutes cukup pakai '/' saja
app.use('/api/users', userRoutes);

// Route Test
app.get('/', (req, res) => {
  res.send('API berjalan 🚀');
});

// Error handling sederhana (opsional tapi bagus untuk debugging)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Terjadi kesalahan pada server!' });
});

// Port
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port http://localhost:${PORT}`);
});

app.listen(3000, () => {
  console.log('Server running...');
});

app.get('/', (req, res) => {
  res.send('API hidup');
});
