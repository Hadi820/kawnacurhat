# 🏢 Kawan Curhat - Konsultan Hukum Bisnis

Website profesional untuk layanan konsultasi hukum bisnis dengan admin panel terintegrasi Supabase.

## 🚀 Features

- ✅ **Modern UI/UX** - Responsive design dengan Tailwind CSS
- ✅ **Admin Panel** - Kelola konten dengan mudah
- ✅ **Supabase Integration** - Database & Authentication
- ✅ **Blog System** - Artikel dan konten dinamis
- ✅ **Testimonials** - Text & Video testimonials
- ✅ **Gallery** - Foto kegiatan dan dokumentasi
- ✅ **Contact Form** - Form kontak terintegrasi
- ✅ **SEO Optimized** - Meta tags dan structured data

## 📋 Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Routing**: React Router

## 🛠️ Installation

### Prerequisites

- Node.js 16+ 
- npm atau yarn
- Akun Supabase

### Setup

1. **Clone repository**
   ```bash
   git clone https://github.com/nopianhadii819-eng/kawancuhrat.git
   cd kawancuhrat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` dan isi dengan credentials Supabase Anda.

4. **Setup Supabase Database**
   
   a. Buat project di [Supabase](https://supabase.com)
   
   b. Jalankan SQL schema:
   - Buka SQL Editor di Supabase Dashboard
   - Copy isi file `supabase-schema.sql`
   - Paste dan Run
   
   c. Tambahkan admin user:
   - Copy isi file `supabase-add-admin.sql`
   - Paste dan Run

5. **Setup Storage**
   - Buka Storage di Supabase Dashboard
   - Create bucket: `images` (public)

6. **Run development server**
   ```bash
   npm run dev
   ```

7. **Open browser**
   ```
   http://localhost:3000
   ```

## 🔐 Admin Access

### Default Credentials

```
URL: http://localhost:3000/admin
Email: info@kawancurhat.com
Password: Gedangburuk22
```

⚠️ **PENTING**: Ganti password setelah login pertama kali!

## 📚 Documentation

- **SUPABASE-QUICK-START.md** - Quick start guide
- **SUPABASE-SETUP-GUIDE.md** - Setup lengkap & API reference
- **SUPABASE-AUTH-GUIDE.md** - Authentication guide
- **RESTART-SERVER.md** - Troubleshooting guide
- **SUPABASE-CORS-SETUP.md** - CORS configuration

## �️ Project Structure

```
kawancuhrat/
├── admin/                  # Admin panel components
│   ├── AdminApp.tsx
│   ├── ContentManager.tsx
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   └── Settings.tsx
├── components/             # Public components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Blog.tsx
│   ├── Testimonials.tsx
│   └── ...
├── lib/                    # Utilities & API
│   ├── supabaseClient.ts   # Supabase client & API helpers
│   └── supabaseAuth.ts     # Authentication helpers
├── hooks/                  # React hooks
│   ├── useAuth.ts          # Authentication hook
│   └── useSettings.ts      # Settings hook
├── types/                  # TypeScript types
│   └── supabase.ts         # Database types
├── docs/                   # Documentation
├── supabase-schema.sql     # Database schema
├── supabase-add-admin.sql  # Admin user setup
└── ...
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Lint
npm run lint         # Run ESLint
```

## 📊 Database Schema

### Tables

- **blog_posts** - Artikel blog
- **services** - Layanan yang ditawarkan
- **testimonials** - Testimoni text
- **video_testimonials** - Testimoni video
- **faq** - Frequently Asked Questions
- **gallery** - Galeri foto
- **clients** - Daftar klien
- **contact_submissions** - Form kontak
- **settings** - Pengaturan website
- **admin_users** - Admin users
- **activity_logs** - Log aktivitas admin

## 🔒 Security

- ✅ Row Level Security (RLS) enabled
- ✅ Supabase Auth untuk authentication
- ✅ Password hashing
- ✅ Session management
- ✅ Rate limiting
- ✅ Activity logging

## 🚀 Deployment

### Vercel (Recommended)

1. Push ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Netlify

1. Push ke GitHub
2. Import project di [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables
6. Deploy

### Environment Variables untuk Production

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SITE_URL=https://kawancurhat.com
```

## 📝 Usage Examples

### Get Blog Posts

```typescript
import { blogPostsAPI } from './lib/supabaseClient';

const { data, error } = await blogPostsAPI.getAll();
```

### Create Blog Post

```typescript
const { data, error } = await blogPostsAPI.create({
  slug: 'artikel-baru',
  title: 'Artikel Baru',
  category: 'Layanan Utama',
  content: 'Konten artikel...',
  is_published: true
});
```

### Upload Image

```typescript
import { uploadFile } from './lib/supabaseClient';

const { url, error } = await uploadFile('images', 'blog', file);
```

### Authentication

```typescript
import { useAuth } from './hooks/useAuth';

function Dashboard() {
  const { user, profile, isAuthenticated, signOut } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" />;
  }
  
  return <div>Welcome, {profile?.full_name}</div>;
}
```

## 🐛 Troubleshooting

### Error: "Failed to fetch"

**Solusi**: Restart development server
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Error: "Invalid login credentials"

**Solusi**: 
1. Cek email dan password
2. Pastikan user sudah ada di tabel `admin_users`
3. Jalankan `supabase-add-admin.sql`

### Error: "CORS error"

**Solusi**: Tambahkan `http://localhost:3000` ke Supabase settings
- Dashboard > Settings > API > Site URL

## 📞 Contact

- **Website**: [kawancurhat.com](http://kawancurhat.com)
- **Email**: info@kawancurhat.com
- **WhatsApp**: +62 856-7886-251

## 📄 License

Copyright © 2026 Kawan Curhat. All rights reserved.

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - Backend as a Service
- [React](https://react.dev) - UI Framework
- [Vite](https://vitejs.dev) - Build Tool
- [Tailwind CSS](https://tailwindcss.com) - CSS Framework

---

**Built with ❤️ by Kawan Curhat Team**
