# 🌐 Setup CORS di Supabase

Untuk menghindari CORS errors, tambahkan URL aplikasi Anda ke Supabase settings.

## 📋 Langkah-langkah

### 1. Buka Supabase Dashboard

1. Login ke [https://supabase.com](https://supabase.com)
2. Pilih project: **liumtgfckmxivpzoocqx**

### 2. Tambahkan Site URL

1. Buka **Settings** > **API**
2. Scroll ke bagian **Configuration**
3. Di field **Site URL**, masukkan:
   ```
   http://localhost:3000
   ```
4. Klik **Save**

### 3. Tambahkan Redirect URLs

1. Masih di **Settings** > **API**
2. Di field **Redirect URLs**, tambahkan:
   ```
   http://localhost:3000/**
   http://localhost:3000/admin
   http://localhost:3000/admin/login
   ```
3. Klik **Save**

### 4. Setup Authentication Settings

1. Buka **Authentication** > **URL Configuration**
2. Tambahkan URLs berikut:

   **Site URL:**
   ```
   http://localhost:3000
   ```

   **Redirect URLs:**
   ```
   http://localhost:3000/**
   http://localhost:3000/admin
   http://localhost:3000/admin/login
   ```

3. Klik **Save**

### 5. Untuk Production

Ketika deploy ke production, tambahkan juga:

```
https://kawancurhat.com
https://kawancurhat.com/**
https://www.kawancurhat.com
https://www.kawancurhat.com/**
```

---

## ✅ Verifikasi

Setelah setup:

1. Restart development server
2. Clear browser cache
3. Test login di `http://localhost:3000/admin`

---

## 🔍 Cek CORS Settings

Di browser console, cek response headers:

```javascript
// Seharusnya ada header:
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Credentials: true
```

---

## 🆘 Troubleshooting

### Masih ada CORS error?

1. **Clear browser cache** (Ctrl+Shift+Delete)
2. **Restart dev server** (Ctrl+C, lalu `npm run dev`)
3. **Cek URL** di Supabase settings sudah benar
4. **Tunggu 1-2 menit** setelah save settings

### Error: "Invalid redirect URL"

**Solusi**: Pastikan URL di Redirect URLs sama persis dengan URL aplikasi (termasuk protocol http/https)

### Error: "Site URL mismatch"

**Solusi**: Pastikan Site URL di Supabase sama dengan URL yang digunakan aplikasi

---

**Setelah setup, CORS error harusnya hilang! 🎉**
