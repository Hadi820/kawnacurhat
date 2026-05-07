# 🚀 Supabase Database - Quick Start

Schema database lengkap untuk aplikasi Kawan Curhat dengan Supabase.

## 📦 File yang Dibuat

```
├── supabase-schema.sql          # SQL schema lengkap
├── SUPABASE-SETUP-GUIDE.md      # Dokumentasi lengkap
├── types/supabase.ts            # TypeScript types
├── lib/supabaseClient.ts        # Supabase client & API helpers
└── .env.example                 # Environment variables template
```

## ⚡ Quick Setup (5 Menit)

### 1. Buat Project Supabase
```bash
# 1. Buka https://supabase.com
# 2. Login/Register
# 3. Klik "New Project"
# 4. Isi nama: kawan-curhat
# 5. Pilih region: Southeast Asia (Singapore)
# 6. Tunggu ~2 menit
```

### 2. Jalankan SQL Schema
```bash
# 1. Buka SQL Editor di Supabase Dashboard
# 2. Copy isi file supabase-schema.sql
# 3. Paste & Run (Ctrl+Enter)
# 4. Tunggu "Success"
```

### 3. Setup Storage
```bash
# 1. Buka Storage di Supabase Dashboard
# 2. Create bucket: "images"
# 3. Set sebagai Public
```

### 4. Setup Environment Variables
```bash
# 1. Copy .env.example ke .env.local
cp .env.example .env.local

# 2. Isi dengan credentials dari Supabase Dashboard > Settings > API
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

### 5. Install Dependencies
```bash
npm install @supabase/supabase-js
```

## 📊 Struktur Database

### 11 Tabel Utama

| Tabel | Deskripsi | Kolom Utama |
|-------|-----------|-------------|
| **blog_posts** | Artikel blog | slug, title, category, image, content |
| **services** | Layanan | slug, title, description |
| **testimonials** | Testimoni text | name, company, quote, rating |
| **video_testimonials** | Testimoni video | name, video_url, thumbnail |
| **faq** | FAQ | question, answer |
| **gallery** | Galeri foto | title, image, category |
| **clients** | Daftar klien | company_name, industry, logo |
| **contact_submissions** | Form kontak | name, email, message, status |
| **settings** | Pengaturan | key, value, category |
| **admin_users** | Admin | email, password_hash, role |
| **activity_logs** | Log aktivitas | action, table_name, admin_id |

## 💻 Contoh Penggunaan

### Import Client
```typescript
import { supabase, blogPostsAPI } from './lib/supabaseClient';
```

### Get Data
```typescript
// Get all blog posts
const { data, error } = await blogPostsAPI.getAll();

// Get single blog post
const { data, error } = await blogPostsAPI.getBySlug('artikel-slug');

// Get all services
const { data, error } = await servicesAPI.getAll();

// Get testimonials
const { data, error } = await testimonialsAPI.getFeatured();
```

### Create Data
```typescript
// Create blog post
const { data, error } = await blogPostsAPI.create({
  slug: 'artikel-baru',
  title: 'Artikel Baru',
  category: 'Layanan Utama',
  content: 'Konten artikel...',
  is_published: true
});

// Submit contact form
const { data, error } = await contactAPI.submit({
  name: 'John Doe',
  email: 'john@example.com',
  message: 'Pesan saya...'
});
```

### Update Data
```typescript
// Update blog post
const { data, error } = await blogPostsAPI.update(postId, {
  title: 'Judul Baru',
  content: 'Konten baru...'
});
```

### Delete Data
```typescript
// Delete blog post
const { data, error } = await blogPostsAPI.delete(postId);
```

### Upload Image
```typescript
import { uploadFile } from './lib/supabaseClient';

// Upload file
const { url, error } = await uploadFile('images', 'blog', file);

// Save URL ke database
await blogPostsAPI.update(postId, { image: url });
```

## 🔒 Security (RLS)

Schema sudah include Row Level Security:

- ✅ **Public Read**: Data yang `is_active = true` bisa dibaca publik
- ✅ **Public Write**: Contact form bisa disubmit publik
- ❌ **Admin Only**: Create/Update/Delete butuh authentication

### Disable RLS (Development Only)
```sql
ALTER TABLE blog_posts DISABLE ROW LEVEL SECURITY;
```

⚠️ **JANGAN disable RLS di production!**

## 📱 API Helpers

File `lib/supabaseClient.ts` sudah include helper functions:

```typescript
// Blog Posts
blogPostsAPI.getAll()
blogPostsAPI.getBySlug(slug)
blogPostsAPI.getByCategory(category)
blogPostsAPI.create(post)
blogPostsAPI.update(id, post)
blogPostsAPI.delete(id)
blogPostsAPI.incrementViews(slug)

// Services
servicesAPI.getAll()
servicesAPI.getBySlug(slug)
servicesAPI.create(service)
servicesAPI.update(id, service)
servicesAPI.delete(id)

// Testimonials
testimonialsAPI.getAll()
testimonialsAPI.getFeatured()
testimonialsAPI.create(testimonial)
testimonialsAPI.update(id, testimonial)
testimonialsAPI.delete(id)

// Video Testimonials
videoTestimonialsAPI.getAll()
videoTestimonialsAPI.getFeatured()
videoTestimonialsAPI.create(video)
videoTestimonialsAPI.update(id, video)
videoTestimonialsAPI.delete(id)

// FAQ
faqAPI.getAll()
faqAPI.getByCategory(category)
faqAPI.create(faq)
faqAPI.update(id, faq)
faqAPI.delete(id)

// Gallery
galleryAPI.getAll()
galleryAPI.getFeatured()
galleryAPI.getByCategory(category)
galleryAPI.create(item)
galleryAPI.update(id, item)
galleryAPI.delete(id)

// Contact
contactAPI.submit(contact)
contactAPI.getAll()
contactAPI.getByStatus(status)
contactAPI.updateStatus(id, status, notes)

// Settings
settingsAPI.getAll()
settingsAPI.getByKey(key)
settingsAPI.getByCategory(category)
settingsAPI.update(key, value)
settingsAPI.create(setting)

// File Upload
uploadFile(bucket, folder, file)
deleteFile(bucket, filePath)
getFilePathFromUrl(url)
```

## 🔄 Migrasi dari LocalStorage

Jika sudah ada data di localStorage, gunakan script ini:

```typescript
import { supabase } from './lib/supabaseClient';

async function migrateFromLocalStorage() {
  const types = ['blog', 'services', 'testimonials', 'faq', 'gallery'];
  
  for (const type of types) {
    const data = localStorage.getItem(`admin_${type}_data`);
    if (data) {
      const items = JSON.parse(data);
      const { error } = await supabase.from(type).insert(items);
      if (error) console.error(error);
    }
  }
}
```

## 📚 Dokumentasi Lengkap

Baca **SUPABASE-SETUP-GUIDE.md** untuk:
- Setup detail step-by-step
- Penjelasan setiap tabel dan kolom
- Contoh query lengkap
- Troubleshooting
- Best practices

## 🆘 Troubleshooting

### Error: "new row violates row-level security policy"
**Solusi**: Disable RLS untuk testing atau setup authentication

### Error: "duplicate key value violates unique constraint"
**Solusi**: Slug/email sudah ada, gunakan yang berbeda

### Gambar tidak muncul
**Solusi**: 
1. Pastikan bucket `images` sudah public
2. Cek URL gambar
3. Cek CORS settings

### Query lambat
**Solusi**:
1. Cek index sudah ada
2. Gunakan `.select()` dengan kolom spesifik
3. Tambah pagination

## 📞 Support

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)
- [JavaScript Client Docs](https://supabase.com/docs/reference/javascript/introduction)

## ✅ Checklist Setup

- [ ] Buat project Supabase
- [ ] Jalankan SQL schema
- [ ] Setup storage bucket `images`
- [ ] Copy credentials ke `.env.local`
- [ ] Install `@supabase/supabase-js`
- [ ] Test koneksi dengan query sederhana
- [ ] Migrasi data dari localStorage (jika ada)
- [ ] Setup authentication untuk admin (optional)

---

**Happy Coding! 🚀**
