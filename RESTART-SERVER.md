# 🔄 Restart Development Server

Error `Failed to fetch` terjadi karena environment variables belum terbaca. Ikuti langkah berikut:

## ✅ Langkah-langkah

### 1. Stop Development Server

Tekan `Ctrl + C` di terminal yang menjalankan dev server.

### 2. Pastikan File `.env.local` Ada

File `.env.local` sudah dibuat dengan credentials yang benar:

```env
VITE_SUPABASE_URL=https://liumtgfckmxivpzoocqx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Restart Development Server

```bash
npm run dev
```

atau

```bash
yarn dev
```

### 4. Clear Browser Cache (Optional)

Jika masih error:
1. Buka DevTools (F12)
2. Klik kanan pada tombol Refresh
3. Pilih "Empty Cache and Hard Reload"

### 5. Test Login

Buka `http://localhost:3000/admin` dan login dengan:

```
Email: info@kawancurhat.com
Password: Gedangburuk22
```

---

## 🔍 Verifikasi Credentials

Jika masih error, cek di browser console:

```javascript
// Buka Console (F12) dan ketik:
console.log(import.meta.env.VITE_SUPABASE_URL);
console.log(import.meta.env.VITE_SUPABASE_ANON_KEY);
```

Harusnya menampilkan:
```
https://liumtgfckmxivpzoocqx.supabase.co
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🆘 Troubleshooting

### Error: "Failed to fetch"

**Penyebab**: Environment variables tidak terbaca

**Solusi**:
1. Pastikan file `.env.local` ada di root project
2. Restart dev server
3. Clear browser cache

### Error: "Invalid API key"

**Penyebab**: API key salah

**Solusi**:
1. Cek API key di Supabase Dashboard > Settings > API
2. Update `.env.local` dengan key yang benar
3. Restart dev server

### Error: "CORS error"

**Penyebab**: CORS tidak dikonfigurasi di Supabase

**Solusi**:
1. Buka Supabase Dashboard > Settings > API
2. Tambahkan `http://localhost:3000` ke "Site URL"
3. Tambahkan `http://localhost:3000` ke "Redirect URLs"

---

## 📝 Catatan

- File `.env.local` tidak akan di-commit ke git (sudah ada di `.gitignore`)
- Credentials sudah hardcoded sebagai fallback di `supabaseClient.ts`
- Jika environment variables tidak terbaca, akan menggunakan fallback values

---

**Setelah restart, login harusnya berhasil! 🚀**
