# Direktori Pengguna — Vue 3 + Tailwind + MockAPI

## 1. Setup MockAPI
1. Buka https://mockapi.io dan buat project baru.
2. Tambahkan resource dengan nama `users`, dengan field:
   - `name` (string)
   - `email` (string)
   - `avatar` (string)
3. Salin base URL project kamu (bentuknya `https://<project-id>.mockapi.io/api`).
4. Buka `src/config.js` dan ganti `<project>` pada `API_URL` dengan project ID kamu.

## 2. Install & jalankan
```bash
npm install
npm run dev
```
Buka `http://localhost:5173`.

## 3. Struktur project
```
src/
  assets/main.css       # Tailwind + style dasar
  components/Layout.vue # header, nav, shell halaman
  views/UserList.vue    # daftar user (tabel di desktop, kartu di mobile)
  views/AddUser.vue     # form tambah user
  router/index.js       # routing ("/" dan "/add")
  config.js             # URL MockAPI
  main.js               # entry point
```

## 4. Build untuk production
```bash
npm run build
```
Hasilnya ada di folder `dist/`.
