-- ============================================
-- ADD ADMIN USER TO admin_users TABLE
-- Menambahkan user yang sudah ada di Supabase Auth ke tabel admin_users
-- ============================================

-- Insert admin user
-- User ID: ac1061f5-4240-48f4-8d67-f72f7f8bc22f
-- Email: info@kawancurhat.com
-- Password: Gedangburuk22 (sudah di-hash di Supabase Auth)

INSERT INTO admin_users (
  id,
  email,
  password_hash,
  full_name,
  role,
  is_active,
  created_at,
  updated_at
) VALUES (
  'ac1061f5-4240-48f4-8d67-f72f7f8bc22f',
  'info@kawancurhat.com',
  '', -- Tidak perlu karena password sudah di Supabase Auth
  'Admin Kawan Curhat',
  'super_admin',
  true,
  NOW(),
  NOW()
)
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  full_name = EXCLUDED.full_name,
  role = EXCLUDED.role,
  is_active = EXCLUDED.is_active,
  updated_at = NOW();

-- Verifikasi user sudah ditambahkan
SELECT 
  id,
  email,
  full_name,
  role,
  is_active,
  created_at
FROM admin_users 
WHERE email = 'info@kawancurhat.com';

-- ============================================
-- OPTIONAL: Confirm email jika belum confirmed
-- ============================================

-- Jika user belum confirmed, jalankan query ini:
-- UPDATE auth.users 
-- SET email_confirmed_at = NOW(),
--     confirmed_at = NOW()
-- WHERE email = 'info@kawancurhat.com'
--   AND email_confirmed_at IS NULL;

-- ============================================
-- OPTIONAL: Update RLS Policies untuk Admin
-- ============================================

-- Policy untuk admin bisa akses semua data
CREATE POLICY "Admin can access all data" ON admin_users
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua blog posts
CREATE POLICY "Admin can manage all blog posts" ON blog_posts
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua services
CREATE POLICY "Admin can manage all services" ON services
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua testimonials
CREATE POLICY "Admin can manage all testimonials" ON testimonials
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua video testimonials
CREATE POLICY "Admin can manage all video testimonials" ON video_testimonials
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua FAQ
CREATE POLICY "Admin can manage all FAQ" ON faq
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua gallery
CREATE POLICY "Admin can manage all gallery" ON gallery
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua clients
CREATE POLICY "Admin can manage all clients" ON clients
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua contact submissions
CREATE POLICY "Admin can manage all contact submissions" ON contact_submissions
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses semua settings
CREATE POLICY "Admin can manage all settings" ON settings
    FOR ALL
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- Policy untuk admin bisa akses activity logs
CREATE POLICY "Admin can view activity logs" ON activity_logs
    FOR SELECT
    USING (
        auth.uid() IN (
            SELECT id FROM admin_users WHERE is_active = true
        )
    );

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Cek user di auth.users
SELECT 
  id,
  email,
  email_confirmed_at,
  created_at,
  last_sign_in_at
FROM auth.users 
WHERE email = 'info@kawancurhat.com';

-- Cek user di admin_users
SELECT 
  id,
  email,
  full_name,
  role,
  is_active,
  last_login,
  created_at
FROM admin_users 
WHERE email = 'info@kawancurhat.com';

-- Cek RLS policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- ============================================
-- NOTES
-- ============================================

-- 1. User sudah ada di Supabase Auth dengan credentials:
--    Email: info@kawancurhat.com
--    Password: Gedangburuk22
--    User ID: ac1061f5-4240-48f4-8d67-f72f7f8bc22f

-- 2. Setelah menjalankan script ini, user bisa login via admin panel

-- 3. PENTING: Ganti password setelah login pertama kali!

-- 4. Untuk menambah admin baru, gunakan format yang sama:
--    - Buat user di Supabase Auth terlebih dahulu
--    - Kemudian insert ke tabel admin_users dengan user ID yang sama

-- 5. Role levels:
--    - super_admin: Full access
--    - admin: Manage content
--    - editor: Edit only

-- ============================================
