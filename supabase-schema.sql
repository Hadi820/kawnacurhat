-- ============================================
-- SCHEMA DATABASE SUPABASE
-- Aplikasi Kawan Curhat - Konsultan Hukum Bisnis
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: blog_posts
-- Menyimpan artikel blog
-- ============================================
CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image TEXT,
    content TEXT,
    excerpt TEXT,
    author TEXT DEFAULT 'Admin',
    published_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_published BOOLEAN DEFAULT true,
    views INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk pencarian dan sorting
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_blog_posts_published ON blog_posts(is_published, published_date DESC);

-- ============================================
-- TABLE: services
-- Menyimpan layanan yang ditawarkan
-- ============================================
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT,
    image TEXT,
    features JSONB,
    price_info TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk sorting
CREATE INDEX idx_services_order ON services(display_order, is_active);
CREATE INDEX idx_services_slug ON services(slug);

-- ============================================
-- TABLE: testimonials
-- Menyimpan testimoni klien (text)
-- ============================================
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    company TEXT,
    role TEXT,
    quote TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
    image TEXT,
    display_order INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk sorting dan filtering
CREATE INDEX idx_testimonials_featured ON testimonials(is_featured, display_order);
CREATE INDEX idx_testimonials_active ON testimonials(is_active, created_at DESC);

-- ============================================
-- TABLE: video_testimonials
-- Menyimpan testimoni video klien
-- ============================================
CREATE TABLE video_testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    company TEXT,
    role TEXT,
    video_url TEXT NOT NULL,
    thumbnail TEXT,
    description TEXT,
    duration TEXT,
    display_order INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk sorting
CREATE INDEX idx_video_testimonials_featured ON video_testimonials(is_featured, display_order);
CREATE INDEX idx_video_testimonials_active ON video_testimonials(is_active, created_at DESC);

-- ============================================
-- TABLE: faq
-- Menyimpan pertanyaan yang sering ditanyakan
-- ============================================
CREATE TABLE faq (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT DEFAULT 'Umum',
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk sorting dan kategori
CREATE INDEX idx_faq_category ON faq(category, display_order);
CREATE INDEX idx_faq_active ON faq(is_active, display_order);

-- ============================================
-- TABLE: gallery
-- Menyimpan foto galeri kegiatan
-- ============================================
CREATE TABLE gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    image TEXT NOT NULL,
    category TEXT DEFAULT 'Kegiatan',
    display_order INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk sorting dan kategori
CREATE INDEX idx_gallery_category ON gallery(category, display_order);
CREATE INDEX idx_gallery_featured ON gallery(is_featured, display_order);
CREATE INDEX idx_gallery_active ON gallery(is_active, created_at DESC);

-- ============================================
-- TABLE: clients
-- Menyimpan daftar klien/partner
-- ============================================
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name TEXT NOT NULL,
    address TEXT,
    industry TEXT,
    logo TEXT,
    website TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk sorting
CREATE INDEX idx_clients_order ON clients(display_order, is_active);

-- ============================================
-- TABLE: contact_submissions
-- Menyimpan data form kontak dari pengunjung
-- ============================================
CREATE TABLE contact_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk status dan tanggal
CREATE INDEX idx_contact_status ON contact_submissions(status, created_at DESC);
CREATE INDEX idx_contact_email ON contact_submissions(email);

-- ============================================
-- TABLE: settings
-- Menyimpan pengaturan website
-- ============================================
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key TEXT UNIQUE NOT NULL,
    value TEXT,
    type TEXT DEFAULT 'text' CHECK (type IN ('text', 'number', 'boolean', 'json', 'image')),
    category TEXT DEFAULT 'general',
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk key lookup
CREATE INDEX idx_settings_key ON settings(key);
CREATE INDEX idx_settings_category ON settings(category);

-- ============================================
-- TABLE: admin_users
-- Menyimpan data admin untuk login
-- ============================================
CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'editor')),
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk login
CREATE INDEX idx_admin_email ON admin_users(email);
CREATE INDEX idx_admin_active ON admin_users(is_active);

-- ============================================
-- TABLE: activity_logs
-- Menyimpan log aktivitas admin
-- ============================================
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    table_name TEXT,
    record_id UUID,
    old_data JSONB,
    new_data JSONB,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk filtering logs
CREATE INDEX idx_activity_admin ON activity_logs(admin_id, created_at DESC);
CREATE INDEX idx_activity_table ON activity_logs(table_name, created_at DESC);

-- ============================================
-- FUNCTIONS: Auto update timestamp
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger ke semua tabel yang punya updated_at
CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_video_testimonials_updated_at BEFORE UPDATE ON video_testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_faq_updated_at BEFORE UPDATE ON faq
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON clients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_submissions_updated_at BEFORE UPDATE ON contact_submissions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS pada semua tabel
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faq ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Policy untuk public read (data yang bisa dilihat publik)
CREATE POLICY "Public can view published blog posts" ON blog_posts
    FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view active services" ON services
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view active testimonials" ON testimonials
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view active video testimonials" ON video_testimonials
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view active FAQ" ON faq
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view active gallery" ON gallery
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view active clients" ON clients
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can view public settings" ON settings
    FOR SELECT USING (category = 'public');

-- Policy untuk contact submissions (public can insert)
CREATE POLICY "Public can submit contact form" ON contact_submissions
    FOR INSERT WITH CHECK (true);

-- Policy untuk admin (full access)
-- Note: Anda perlu mengatur authentication dengan Supabase Auth
-- dan menggunakan auth.uid() untuk validasi admin

-- ============================================
-- SAMPLE DATA INSERT
-- ============================================

-- Insert sample blog posts
INSERT INTO blog_posts (slug, title, category, image) VALUES
('pentingnya-audit-kontrak', 'Pentingnya Audit Kontrak Bisnis untuk Melindungi Perusahaan Anda', 'Layanan Utama', '/aset/Folder Baru/BLOG/VENA-1.jpg'),
('mitigasi-risiko-hukum', '5 Strategi Mitigasi Risiko Hukum yang Wajib Diketahui Pengusaha', 'Layanan Utama', '/aset/Folder Baru/BLOG/VENA-3.jpg'),
('tips-negosiasi-kontrak', 'Tips Negosiasi dalam Penyelesaian Kesepakatan Bisnis', 'Layanan Utama', '/aset/Folder Baru/BLOG/VENA-23.jpg');

-- Insert sample services
INSERT INTO services (slug, title, description, display_order) VALUES
('konsultasi-hukum-bisnis', 'Konsultasi Hukum Bisnis', 'Konsultasi hukum bisnis yang komprehensif untuk membantu Anda mengambil keputusan bisnis yang tepat dan sesuai dengan regulasi yang berlaku.', 1),
('perlindungan-bisnis', 'Perlindungan Bisnis', 'Perlindungan bisnis dari risiko hukum dan potensi sengketa melalui strategi preventif yang terukur dan komprehensif.', 2),
('penyusunan-kontrak', 'Penyusunan dan Audit Kontrak', 'Penyusunan dan audit kontrak secara profesional untuk memastikan kepentingan bisnis Anda terlindungi dengan baik.', 3),
('mitigasi-risiko', 'Mitigasi Risiko', 'Mitigasi risiko hukum dan bisnis untuk menjaga kelangsungan dan pertumbuhan usaha Anda secara berkelanjutan.', 4),
('negosiasi', 'Negosiasi', 'Negosiasi dalam penyelesaian kesepakatan atau konflik untuk mencapai solusi yang menguntungkan semua pihak.', 5),
('pendampingan-hukum', 'Pendampingan Hukum', 'Pendampingan hukum untuk pelaku usaha dan profesional dalam setiap tahapan proses bisnis yang Anda jalani.', 6);

-- Insert sample testimonials
INSERT INTO testimonials (name, company, quote, rating, image, display_order) VALUES
('ASG', 'Klien Kawan Curhat', 'Konsultasi yang sangat membantu! Kawan Curhat memberikan solusi praktis untuk masalah kontrak bisnis kami. Sangat profesional dan mudah dipahami.', 5, '/aset/Folder Baru/ASG.jpg', 1),
('KH Yusuf Mansur', 'Tokoh Nasional', 'Tim yang sangat responsif dan komunikatif. Mereka membantu kami dalam penyusunan kontrak kerjasama dengan sangat detail dan aman.', 5, '/aset/Folder Baru/KH Yusuf Mansur.jpg', 2),
('Ahmad Wijaya', 'UD Sejahtera Abadi', 'Pendampingan hukum bisnis yang luar biasa! Kawan Curhat membantu kami menghindari risiko hukum yang tidak kami sadari sebelumnya.', 5, '/aset/FQGwjWxFujEGoR5UIhNoCDGNls.png', 3);

-- Insert sample FAQ
INSERT INTO faq (question, answer, display_order) VALUES
('Apa saja layanan yang ditawarkan Kawan Curhat?', 'Kami menyediakan layanan konsultasi hukum bisnis, perlindungan bisnis dari risiko hukum, penyusunan dan audit kontrak, mitigasi risiko, negosiasi & mediasi, serta pendampingan hukum untuk pelaku usaha dan profesional.', 1),
('Bagaimana cara memulai konsultasi dengan Kawan Curhat?', 'Anda dapat menghubungi kami melalui WhatsApp di 08567886251 atau mengisi formulir kontak di website. Kami akan menjadwalkan konsultasi awal untuk memahami kebutuhan bisnis Anda.', 2),
('Apakah konsultasi pertama berbayar?', 'Kami menawarkan konsultasi awal gratis untuk memahami kebutuhan Anda. Setelah itu, kami akan memberikan proposal layanan dengan biaya yang transparan sesuai dengan kompleksitas kebutuhan bisnis Anda.', 3);

-- Insert sample settings
INSERT INTO settings (key, value, type, category, description) VALUES
('site_name', 'Kawan Curhat', 'text', 'general', 'Nama website'),
('site_tagline', 'Konsultan Hukum Bisnis Terpercaya', 'text', 'general', 'Tagline website'),
('contact_email', 'info@kawancurhat.com', 'text', 'contact', 'Email kontak'),
('contact_phone', '08567886251', 'text', 'contact', 'Nomor telepon'),
('contact_whatsapp', '6285678862511', 'text', 'contact', 'Nomor WhatsApp'),
('contact_address', 'Jakarta, Indonesia', 'text', 'contact', 'Alamat kantor'),
('social_facebook', 'https://facebook.com/kawancurhat', 'text', 'social', 'Link Facebook'),
('social_instagram', 'https://instagram.com/kawancurhat', 'text', 'social', 'Link Instagram'),
('social_linkedin', 'https://linkedin.com/company/kawancurhat', 'text', 'social', 'Link LinkedIn');

-- ============================================
-- VIEWS untuk kemudahan query
-- ============================================

-- View untuk blog posts dengan statistik
CREATE VIEW blog_posts_stats AS
SELECT 
    bp.*,
    COUNT(DISTINCT cs.id) as comment_count
FROM blog_posts bp
LEFT JOIN contact_submissions cs ON cs.subject LIKE '%' || bp.slug || '%'
GROUP BY bp.id;

-- View untuk testimonials summary
CREATE VIEW testimonials_summary AS
SELECT 
    COUNT(*) as total_testimonials,
    AVG(rating) as average_rating,
    COUNT(CASE WHEN is_featured THEN 1 END) as featured_count
FROM testimonials
WHERE is_active = true;

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE blog_posts IS 'Menyimpan artikel blog dan konten';
COMMENT ON TABLE services IS 'Menyimpan layanan yang ditawarkan';
COMMENT ON TABLE testimonials IS 'Menyimpan testimoni klien dalam bentuk text';
COMMENT ON TABLE video_testimonials IS 'Menyimpan testimoni klien dalam bentuk video';
COMMENT ON TABLE faq IS 'Menyimpan pertanyaan yang sering ditanyakan';
COMMENT ON TABLE gallery IS 'Menyimpan foto galeri kegiatan';
COMMENT ON TABLE clients IS 'Menyimpan daftar klien/partner';
COMMENT ON TABLE contact_submissions IS 'Menyimpan data form kontak dari pengunjung';
COMMENT ON TABLE settings IS 'Menyimpan pengaturan website';
COMMENT ON TABLE admin_users IS 'Menyimpan data admin untuk login';
COMMENT ON TABLE activity_logs IS 'Menyimpan log aktivitas admin';
