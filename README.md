### Deskripsi Singkat Proyek
Custra merupakan portal web yang berisi probabilitas nasabah bank akan berlangganan produk deposito berjangka.
Pengembangannya dibagi menjadi 3 bagian: model machine learning, backend, frontend.

### Petunjuk Setup Environment
Setup environment dilakukan pada bagian custra-backend:
1. Buat file .env
2. Isi nama variabel dan value variabel pada file .env sesuai template .env.example

### Tautan Model ML (Jika Ada)
Tautan untuk mengunduh (download) dan memuat (load) model Machine Learning yang digunakan:
https://drive.google.com/drive/folders/1tS55MjulUH2rjPLtoqhhAY_oWjRAE3dY?usp=sharing

### Cara Menjalankan Aplikasi
#### Menjalankan aplikasi web di lokal:
1. Buat database postgre (contoh nama database: lead-scoring-db)
2. Buka folder proyek custra-backend di terminal/CMD
3. Ketikkan python -m uvicorn main:app
4. Buka folder proyek custra-frontend di terminal/CMD
5. Ketikkan npm run dev
6. Akses localhost:5173 di browser

#### Aplikasi web yang sudah di deploy:
1. Akses custra.vercel.app di browser

### Informasi Login
Terdapat 2 akun sales dengan username yang berbeda, namun passwordnya sama.
username: sales_a
password: agentPass123!

username: sales_b
password: agentPass123!
