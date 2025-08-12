/* 
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.json({ message: "Halo dari API" })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
*/

const mysql = require('mysql2');

// Buat koneksi ke database
const connection = mysql.createConnection({
  host: 'localhost', // ganti kalau MySQL ada di server lain
  user: 'root',      // username MySQL
  password: 'nerinerineri',      // password MySQL
  database: 'rumahsakit' // nama database
});

// Tes koneksi
connection.connect((err) => {
  if (err) {
    console.error('Koneksi gagal:', err);
    return;
  }
  console.log('Koneksi berhasil ke MySQL!');
});

// Contoh query SELECT
connection.query('SELECT * FROM karyawan', (err, results) => {
  if (err) {
    console.error('Query error:', err);
    return;
  }
  console.log('Data dari tabel karyawan:', results);
});

// Tutup koneksi (opsional)
connection.end();

