# 🔐 Panduan Authentication Supabase

Dokumentasi lengkap untuk setup dan penggunaan authentication dengan Supabase.

## 📋 Daftar Isi

1. [Kredensial Admin](#kredensial-admin)
2. [Setup Authentication](#setup-authentication)
3. [Cara Login](#cara-login)
4. [Penggunaan di Kode](#penggunaan-di-kode)
5. [Menambah Admin Baru](#menambah-admin-baru)
6. [Security Best Practices](#security-best-practices)

---

## 🔑 Kredensial Admin

### Admin Utama (Sudah Dibuat)

```
Email: info@kawancurhat.com
Password: Gedangburuk22
User ID: ac1061f5-4240-48f4-8d67-f72f7f8bc22f
```

⚠️ **PENTING**: Ganti password ini setelah login pertama kali!

---

## 🚀 Setup Authentication

### 1. Pastikan User Sudah Ada di Supabase Auth

User dengan email `info@kawancurhat.com` sudah terdaftar di Supabase Auth. Anda bisa cek di:
- Dashboard Supabase > Authentication > Users

### 2. Tambahkan User ke Tabel admin_users

Jalankan SQL ini di Supabase SQL Editor:

```sql
-- Insert admin user ke tabel admin_users
INSERT INTO admin_users (
  id,
  email,
  password_hash,
  full_name,
  role,
  is_active
) VALUES (
  'ac1061f5-4240-48f4-8d67-f72f7f8bc22f',
  'info@kawancurhat.com',
  '', -- Tidak perlu karena password di Supabase Auth
  'Admin Kawan Curhat',
  'super_admin',
  true
)
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  full_name = EXCLUDED.full_name,
  role = EXCLUDED.role,
  is_active = EXCLUDED.is_active;
```

### 3. Verifikasi Setup

Cek apakah user sudah ada di tabel:

```sql
SELECT * FROM admin_users WHERE email = 'info@kawancurhat.com';
```

---

## 🔓 Cara Login

### Via Admin Panel

1. Buka `/admin` di browser
2. Masukkan kredensial:
   - Email: `info@kawancurhat.com`
   - Password: `Gedangburuk22`
3. Klik "Masuk"

### Via Kode

```typescript
import { signIn } from './lib/supabaseAuth';

const { user, session, error } = await signIn(
  'info@kawancurhat.com',
  'Gedangburuk22'
);

if (error) {
  console.error('Login gagal:', error);
} else {
  console.log('Login berhasil:', user);
}
```

---

## 💻 Penggunaan di Kode

### 1. Menggunakan useAuth Hook

```typescript
import { useAuth } from '../hooks/useAuth';

function AdminDashboard() {
  const { user, profile, isAuthenticated, isAdmin, signOut } = useAuth();

  if (!isAuthenticated) {
    return <div>Silakan login terlebih dahulu</div>;
  }

  return (
    <div>
      <h1>Selamat datang, {profile?.full_name}</h1>
      <p>Email: {user?.email}</p>
      <p>Role: {profile?.role}</p>
      <button onClick={signOut}>Logout</button>
    </div>
  );
}
```

### 2. Protected Route

```typescript
import { useAuth } from '../hooks/useAuth';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" />;
  }

  return <>{children}</>;
}

// Penggunaan
<Route path="/admin" element={
  <ProtectedRoute>
    <AdminDashboard />
  </ProtectedRoute>
} />
```

### 3. Check Admin Access

```typescript
import { hasAdminAccess } from './lib/supabaseAuth';

const userId = 'ac1061f5-4240-48f4-8d67-f72f7f8bc22f';
const isAdmin = await hasAdminAccess(userId);

if (isAdmin) {
  console.log('User memiliki akses admin');
} else {
  console.log('User tidak memiliki akses admin');
}
```

### 4. Get Current User

```typescript
import { getCurrentUser } from './lib/supabaseAuth';

const user = await getCurrentUser();
if (user) {
  console.log('User ID:', user.id);
  console.log('Email:', user.email);
}
```

### 5. Logout

```typescript
import { signOut } from './lib/supabaseAuth';

await signOut();
console.log('Logout berhasil');
```

### 6. Log Activity

```typescript
import { logActivity } from './lib/supabaseAuth';

// Log ketika admin membuat blog post
await logActivity(
  userId,
  'create',
  'blog_posts',
  postId,
  null,
  { title: 'Artikel Baru', content: '...' }
);

// Log ketika admin update service
await logActivity(
  userId,
  'update',
  'services',
  serviceId,
  { title: 'Judul Lama' },
  { title: 'Judul Baru' }
);

// Log ketika admin delete testimonial
await logActivity(
  userId,
  'delete',
  'testimonials',
  testimonialId,
  { name: 'John Doe', quote: '...' },
  null
);
```

---

## 👥 Menambah Admin Baru

### Via Supabase Dashboard

1. **Buat User di Auth**
   - Buka Dashboard > Authentication > Users
   - Klik "Invite User" atau "Add User"
   - Masukkan email dan password
   - Klik "Create User"

2. **Tambahkan ke Tabel admin_users**
   
   Jalankan SQL ini (ganti dengan data yang sesuai):

   ```sql
   INSERT INTO admin_users (
     id,
     email,
     password_hash,
     full_name,
     role,
     is_active
   ) VALUES (
     'user-id-dari-auth', -- Ambil dari Auth > Users
     'admin2@kawancurhat.com',
     '',
     'Admin Kedua',
     'admin', -- atau 'editor'
     true
   );
   ```

### Via Kode (Programmatic)

```typescript
import { signUp, createAdminProfile } from './lib/supabaseAuth';

// 1. Register user di Supabase Auth
const { user, error } = await signUp(
  'admin2@kawancurhat.com',
  'password123',
  'Admin Kedua'
);

if (error) {
  console.error('Error creating user:', error);
  return;
}

// 2. Create admin profile
if (user) {
  const { profile, error: profileError } = await createAdminProfile(
    user.id,
    user.email!,
    'Admin Kedua',
    'admin' // atau 'editor' atau 'super_admin'
  );

  if (profileError) {
    console.error('Error creating profile:', profileError);
  } else {
    console.log('Admin baru berhasil dibuat:', profile);
  }
}
```

### Role Levels

- **super_admin**: Full access, bisa manage admin lain
- **admin**: Bisa manage semua konten
- **editor**: Hanya bisa edit konten, tidak bisa delete

---

## 🔒 Security Best Practices

### 1. Ganti Password Default

Setelah login pertama kali, ganti password:

```typescript
import { updatePassword } from './lib/supabaseAuth';

await updatePassword('PasswordBaruYangKuat123!');
```

Atau via Supabase Dashboard:
- Authentication > Users > Click user > Reset Password

### 2. Enable Email Confirmation

Di Supabase Dashboard:
- Authentication > Settings > Email Auth
- Enable "Confirm email"

### 3. Setup Password Requirements

Di Supabase Dashboard:
- Authentication > Settings > Password Requirements
- Set minimum length: 8 characters
- Require uppercase, lowercase, numbers

### 4. Enable MFA (Multi-Factor Authentication)

```typescript
// Enable MFA untuk user
const { data, error } = await supabase.auth.mfa.enroll({
  factorType: 'totp',
});
```

### 5. Setup Row Level Security (RLS)

Schema sudah include RLS policies. Pastikan tidak disable di production!

```sql
-- Cek RLS status
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- Enable RLS jika disabled
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
```

### 6. Limit Login Attempts

Supabase sudah handle rate limiting secara default:
- Max 5 login attempts per hour per IP
- Automatic lockout setelah failed attempts

### 7. Session Management

```typescript
// Set session timeout (default: 1 hour)
const { data, error } = await supabase.auth.refreshSession();

// Force logout semua sessions
await supabase.auth.signOut({ scope: 'global' });
```

### 8. Audit Logs

Selalu log aktivitas admin:

```typescript
// Setiap kali admin melakukan action
await logActivity(
  adminId,
  'action_name',
  'table_name',
  recordId,
  oldData,
  newData
);

// Review logs secara berkala
const { logs } = await getActivityLogs(adminId, 100);
console.log('Recent activities:', logs);
```

---

## 🔧 Troubleshooting

### Error: "Invalid login credentials"

**Penyebab**: Email atau password salah

**Solusi**:
1. Cek email dan password
2. Reset password via Supabase Dashboard
3. Pastikan user sudah confirmed

### Error: "Email not confirmed"

**Penyebab**: User belum konfirmasi email

**Solusi**:
```sql
-- Confirm user manually
UPDATE auth.users 
SET email_confirmed_at = NOW() 
WHERE email = 'info@kawancurhat.com';
```

### Error: "User not found in admin_users"

**Penyebab**: User ada di Auth tapi tidak di tabel admin_users

**Solusi**: Jalankan INSERT query di atas untuk menambahkan ke admin_users

### Session Expired

**Solusi**:
```typescript
// Refresh session
const { data, error } = await supabase.auth.refreshSession();
```

### Cannot Access Admin Panel

**Solusi**:
1. Cek `is_active = true` di tabel admin_users
2. Cek RLS policies
3. Clear browser cache dan cookies
4. Cek console untuk error messages

---

## 📚 API Reference

### Authentication Functions

```typescript
// Login
signIn(email: string, password: string)

// Logout
signOut()

// Get current user
getCurrentUser()

// Get current session
getCurrentSession()

// Check if authenticated
isAuthenticated()

// Register new user
signUp(email: string, password: string, fullName: string)

// Reset password
resetPassword(email: string)

// Update password
updatePassword(newPassword: string)

// Subscribe to auth changes
onAuthStateChange(callback: (user: User | null) => void)
```

### Admin Management Functions

```typescript
// Get admin profile
getAdminProfile(userId: string)

// Create admin profile
createAdminProfile(userId: string, email: string, fullName: string, role: string)

// Update last login
updateLastLogin(userId: string)

// Check admin access
hasAdminAccess(userId: string)

// Get admin role
getAdminRole(userId: string)
```

### Activity Logging Functions

```typescript
// Log activity
logActivity(
  adminId: string,
  action: string,
  tableName?: string,
  recordId?: string,
  oldData?: any,
  newData?: any
)

// Get activity logs
getActivityLogs(adminId?: string, limit?: number)
```

### Helper Functions

```typescript
// Format error message
getAuthErrorMessage(error: any)

// Validate email
isValidEmail(email: string)

// Validate password
isValidPassword(password: string)
```

---

## 🎯 Next Steps

1. ✅ Login dengan kredensial yang diberikan
2. ✅ Ganti password default
3. ✅ Test semua fitur authentication
4. ✅ Tambah admin baru jika diperlukan
5. ✅ Setup email templates di Supabase
6. ✅ Enable MFA untuk security tambahan
7. ✅ Review activity logs secara berkala

---

## 📞 Support

Jika ada masalah:
1. Cek error message di console
2. Review Supabase logs di Dashboard > Logs
3. Cek dokumentasi Supabase Auth: https://supabase.com/docs/guides/auth

---

**Happy Coding! 🚀**
