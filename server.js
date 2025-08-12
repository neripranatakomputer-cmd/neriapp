const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

app.use(express.json()); // middleware untuk parsing JSON

// Koneksi ke MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // ganti sesuai MySQL kamu
  password: 'nerinerineri', // ganti sesuai MySQL kamu
  database: 'rumahsakitdb'
});

db.connect(err => {
  if (err) {
    console.error('Koneksi gagal:', err);
    return;
  }
  console.log('Terhubung ke MySQL');
});

// Route default
app.get('/', (req, res) => {
  res.send('API Rumah Sakit aktif! Gunakan endpoint /karyawan');
});

// ===== CRUD =====

// 1. GET semua karyawan
app.get('/karyawan', (req, res) => {
  db.query('SELECT * FROM karyawan', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// 2. GET karyawan berdasarkan ID
app.get('/karyawan/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM karyawan WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Karyawan tidak ditemukan' });
    res.json(results[0]);
  });
});

// 3. POST tambah karyawan
app.post('/karyawan', (req, res) => {
  const { nama, email, alamat } = req.body;
  db.query('INSERT INTO karyawan (nama, email, alamat) VALUES (?, ?, ?)',
    [nama, email, alamat],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Karyawan berhasil ditambahkan', id: results.insertId });
    }
  );
});

// 4. PUT update karyawan
app.put('/karyawan/:id', (req, res) => {
  const { id } = req.params;
  const { nama, email, alamat } = req.body;
  db.query('UPDATE karyawan SET nama=?, email=?, alamat=? WHERE id=?',
    [nama, email, alamat, id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Karyawan berhasil diupdate' });
    }
  );
});

// 5. DELETE hapus karyawan
app.delete('/karyawan/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM karyawan WHERE id=?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Karyawan berhasil dihapus' });
  });
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
