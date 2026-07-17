# Dossier — Todo App (Tugas 11)

Frontend React + Vite + Tailwind CSS v4 untuk Todo App full-stack CRUD, terintegrasi dengan backend **NestJS + MySQL** dari Tugas Modul 9 (`todo-api`).

## Menjalankan

### 1. Backend (NestJS)

```bash
cd todo-api
npm install
npm run start:dev
```

Pastikan XAMPP (MySQL) aktif dan database `todo_db` sudah dibuat. Backend berjalan di `http://localhost:3000/api/v1/todos`.

### 2. Frontend (React)

```bash
cd todo-app
npm install
npm run dev
```

Berjalan di `http://localhost:5173` — sudah cocok dengan `CORS_ORIGIN` default backend.

Alamat API bisa diubah lewat file `.env`:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

## Fitur

| Fitur | Keterangan |
| --- | --- |
| List Todo | Menampilkan semua todo dengan status selesai/belum |
| Add Todo | Modal form (POST) — judul, deskripsi, prioritas, jatuh tempo |
| Edit Todo | Modal form ter-prepopulate (PUT) |
| Toggle Complete | Checkbox menandai selesai/belum (PUT) |
| Delete Todo | Tombol hapus + dialog konfirmasi (DELETE) |
| Filter | Semua / Aktif / Selesai |
| Refetch | Data otomatis di-refresh setelah setiap operasi CRUD |
| Loading & Error | Skeleton loading, banner error dengan tombol "Coba Lagi", pesan error per aksi di dalam modal |

## Struktur

```
src/
├── components/     # Header, FilterTabs, TodoRow, TodoModal, ConfirmDialog, StatusViews
├── hooks/
│   └── useTodos.js # fetch, create, update, delete + loading/error state
├── lib/
│   ├── api.js       # klien fetch ke backend NestJS
│   └── priority.js  # helper label & warna prioritas
├── App.jsx
└── index.css        # Tailwind v4 + token warna/tipografi tema "dossier"
```
