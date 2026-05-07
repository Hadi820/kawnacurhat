# 🚀 Supabase Quick Start Guide

Panduan cepat untuk mulai menggunakan Supabase dengan aplikasi Kawan Curhat.

## ✅ Checklist Setup (5 Menit)

### 1. Jalankan SQL Schema
```bash
# Buka Supabase Dashboard > SQL Editor
# Copy isi file: supabase-schema.sql
# Paste & Run (Ctrl+Enter)
```

### 2. Tambahkan Admin User
```bash
# Di SQL Editor, jalankan:
# Copy isi file: supabase-add-admin.sql
# Paste & Run
```

### 3. Setup Storage
```bash
# Buka Storage > Create bucket
# Nama: images
# Public: Yes
```

### 4. Install Dependencies
```bash
npm install @supabase/supabase-js
```

### 5. Test Login
```
URL: http://localhost:3000/admin
Email: info@kawancurhat.com
Password: Gedangburuk22
```

---

## 📁 File Structure

```
├── supabase-schema.sql          # Database schema
├── supabase-add-admin.sql       # Add admin user
├── types/supabase.ts            # TypeScript types
├── lib/
│   ├── supabaseClient.ts        # Supabase client & API
│   └── supabaseAuth.ts          # Authentication helpers
├── hooks/
│   └── useAuth.ts               # Auth React hook
├── admin/
│   └── Login.tsx                # Login page (updated)
└── .env                         # Environment variables
```

---

## 🔑 Admin Credentials

```
Email: info@kawancurhat.com
Password: Gedangburuk22
User ID: ac1061f5-4240-48f4-8d67-f72f7f8bc22f
Role: super_admin
```

⚠️ **GANTI PASSWORD SETELAH LOGIN PERTAMA!**

---

## 💻 Contoh Penggunaan

### Login
```typescript
import { signIn } from './lib/supabaseAuth';

const { user, error } = await signIn(
  'info@kawancurhat.com',
  'Gedangburuk22'
);
```

### Get Data
```typescript
import { blogPostsAPI } from './lib/supabaseClient';

// Get all blog posts
const { data } = await blogPostsAPI.getAll();

// Get single post
const { data } = await blogPostsAPI.getBySlug('artikel-slug');
```

### Create Data
```typescript
// Create blog post
const { data } = await blogPostsAPI.create({
  slug: 'artikel-baru',
  title: 'Artikel Baru',
  category: 'Layanan Utama',
  content: 'Konten...',
  is_published: true
});
```

### Upload Image
```typescript
import { uploadFile } from './lib/supabaseClient';

const { url } = await uploadFile('images', 'blog', file);
```

### Use Auth Hook
```typescript
import { useAuth } from './hooks/useAuth';

function Dashboard() {
  const { user, profile, isAuthenticated, signOut } = useAuth();
  
  return (
    <div>
      <h1>Welcome, {profile?.full_name}</h1>
      <button onClick={signOut}>Logout</button>
    </div>
  );
}
```

---

## 📊 Database Tables

| Tabel | Deskripsi |
|-------|-----------|
| blog_posts | Artikel blog |
| services | Layanan |
| testimonials | Testimoni text |
| video_testimonials | Testimoni video |
| faq | FAQ |
| gallery | Galeri foto |
| clients | Daftar klien |
| contact_submissions | Form kontak |
| settings | Pengaturan |
| admin_users | Admin |
| activity_logs | Log aktivitas |

---

## 🔒 Security

### RLS (Row Level Security)
- ✅ Sudah enabled untuk semua tabel
- ✅ Public bisa read data yang `is_active = true`
- ✅ Admin bisa full access
- ✅ Public bisa submit contact form

### Authentication
- ✅ Email/Password authentication
- ✅ Session management
- ✅ Password hashing
- ✅ Rate limiting

---

## 🆘 Troubleshooting

### Login Gagal
```sql
-- Cek user di auth.users
SELECT * FROM auth.users WHERE email = 'info@kawancurhat.com';

-- Cek user di admin_users
SELECT * FROM admin_users WHERE email = 'info@kawancurhat.com';

-- Confirm email jika belum
UPDATE auth.users 
SET email_confirmed_at = NOW() 
WHERE email = 'info@kawancurhat.com';
```

### Data Tidak Muncul
```sql
-- Disable RLS untuk testing (development only!)
ALTER TABLE blog_posts DISABLE ROW LEVEL SECURITY;
```

### Upload Gagal
- Pastikan bucket `images` sudah public
- Cek CORS settings di Storage

---

## 📚 Dokumentasi Lengkap

- **SUPABASE-SETUP-GUIDE.md** - Setup detail & API reference
- **SUPABASE-AUTH-GUIDE.md** - Authentication guide
- **SUPABASE-README.md** - Quick reference

---

## 🎯 Next Steps

1. ✅ Login ke admin panel
2. ✅ Ganti password
3. ✅ Test CRUD operations
4. ✅ Upload test image
5. ✅ Review activity logs
6. ✅ Setup email templates (optional)
7. ✅ Enable MFA (optional)

---

## 📞 Support

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)
- [JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

---

**Ready to go! 🚀**
