// ============================================
// SUPABASE CLIENT CONFIGURATION
// Setup Supabase client untuk aplikasi
// ============================================

import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase';

// Supabase credentials
// PENTING: Ganti dengan credentials Anda sendiri dari Supabase Dashboard
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 
                    process.env.NEXT_PUBLIC_SUPABASE_URL || 
                    'https://liumtgfckmxivpzoocqx.supabase.co';

const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 
                        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
                        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxpdW10Z2Zja214aXZwem9vY3F4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxMzk2NDAsImV4cCI6MjA5MzcxNTY0MH0.0BgnbqMs_ynwzun7AIoUEi02vIeXjzTvspUq_Xi--yk';

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Type helpers untuk table operations
type Tables = Database['public']['Tables'];
type BlogPostInsert = Tables['blog_posts']['Insert'];
type BlogPostUpdate = Tables['blog_posts']['Update'];
type ServiceInsert = Tables['services']['Insert'];
type ServiceUpdate = Tables['services']['Update'];
type TestimonialInsert = Tables['testimonials']['Insert'];
type TestimonialUpdate = Tables['testimonials']['Update'];
type VideoTestimonialInsert = Tables['video_testimonials']['Insert'];
type VideoTestimonialUpdate = Tables['video_testimonials']['Update'];
type FAQInsert = Tables['faq']['Insert'];
type FAQUpdate = Tables['faq']['Update'];
type GalleryInsert = Tables['gallery']['Insert'];
type GalleryUpdate = Tables['gallery']['Update'];
type ContactInsert = Tables['contact_submissions']['Insert'];
type SettingInsert = Tables['settings']['Insert'];

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Upload file ke Supabase Storage
 * @param bucket - Nama bucket (e.g., 'images')
 * @param folder - Folder path (e.g., 'blog', 'gallery')
 * @param file - File object dari input
 * @returns Public URL dari file yang diupload
 */
export async function uploadFile(
  bucket: string,
  folder: string,
  file: File
): Promise<{ url: string | null; error: Error | null }> {
  try {
    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    // Upload file
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      throw error;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return { url: publicUrl, error: null };
  } catch (error) {
    console.error('Error uploading file:', error);
    return { url: null, error: error as Error };
  }
}

/**
 * Delete file dari Supabase Storage
 * @param bucket - Nama bucket
 * @param filePath - Path file yang akan dihapus
 */
export async function deleteFile(
  bucket: string,
  filePath: string
): Promise<{ success: boolean; error: Error | null }> {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      throw error;
    }

    return { success: true, error: null };
  } catch (error) {
    console.error('Error deleting file:', error);
    return { success: false, error: error as Error };
  }
}

/**
 * Get file path dari URL
 * @param url - Public URL dari Supabase Storage
 * @returns File path
 */
export function getFilePathFromUrl(url: string): string {
  const urlParts = url.split('/storage/v1/object/public/');
  if (urlParts.length > 1) {
    return urlParts[1];
  }
  return '';
}

// ============================================
// API HELPERS untuk setiap tabel
// ============================================

/**
 * Blog Posts API
 */
export const blogPostsAPI = {
  // Get all published blog posts
  async getAll() {
    return await supabase
      .from('blog_posts')
      .select('*')
      .eq('is_published', true)
      .order('published_date', { ascending: false });
  },

  // Get single blog post by slug
  async getBySlug(slug: string) {
    return await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .single();
  },

  // Get blog posts by category
  async getByCategory(category: string) {
    return await supabase
      .from('blog_posts')
      .select('*')
      .eq('category', category)
      .eq('is_published', true)
      .order('published_date', { ascending: false });
  },

  // Create new blog post
  async create(post: BlogPostInsert) {
    return await supabase
      .from('blog_posts')
      .insert([post])
      .select()
      .single();
  },

  // Update blog post
  async update(id: string, post: BlogPostUpdate) {
    return await supabase
      .from('blog_posts')
      .update(post)
      .eq('id', id)
      .select()
      .single();
  },

  // Delete blog post
  async delete(id: string) {
    return await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id);
  },

  // Increment views
  async incrementViews(slug: string) {
    const { data: post } = await this.getBySlug(slug);
    if (post) {
      const updateData: BlogPostUpdate = { 
        views: (post.views || 0) + 1 
      };
      return await supabase
        .from('blog_posts')
        .update(updateData)
        .eq('slug', slug);
    }
  },
};

/**
 * Services API
 */
export const servicesAPI = {
  // Get all active services
  async getAll() {
    return await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Get single service by slug
  async getBySlug(slug: string) {
    return await supabase
      .from('services')
      .select('*')
      .eq('slug', slug)
      .single();
  },

  // Create new service
  async create(service: ServiceInsert) {
    return await supabase
      .from('services')
      .insert([service])
      .select()
      .single();
  },

  // Update service
  async update(id: string, service: ServiceUpdate) {
    return await supabase
      .from('services')
      .update(service)
      .eq('id', id)
      .select()
      .single();
  },

  // Delete service
  async delete(id: string) {
    return await supabase
      .from('services')
      .delete()
      .eq('id', id);
  },
};

/**
 * Testimonials API
 */
export const testimonialsAPI = {
  // Get all active testimonials
  async getAll() {
    return await supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Get featured testimonials
  async getFeatured() {
    return await supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('display_order', { ascending: true });
  },

  // Create new testimonial
  async create(testimonial: TestimonialInsert) {
    return await supabase
      .from('testimonials')
      .insert([testimonial])
      .select()
      .single();
  },

  // Update testimonial
  async update(id: string, testimonial: TestimonialUpdate) {
    return await supabase
      .from('testimonials')
      .update(testimonial)
      .eq('id', id)
      .select()
      .single();
  },

  // Delete testimonial
  async delete(id: string) {
    return await supabase
      .from('testimonials')
      .delete()
      .eq('id', id);
  },
};

/**
 * Video Testimonials API
 */
export const videoTestimonialsAPI = {
  // Get all active video testimonials
  async getAll() {
    return await supabase
      .from('video_testimonials')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Get featured video testimonials
  async getFeatured() {
    return await supabase
      .from('video_testimonials')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('display_order', { ascending: true });
  },

  // Create new video testimonial
  async create(video: VideoTestimonialInsert) {
    return await supabase
      .from('video_testimonials')
      .insert([video])
      .select()
      .single();
  },

  // Update video testimonial
  async update(id: string, video: VideoTestimonialUpdate) {
    return await supabase
      .from('video_testimonials')
      .update(video)
      .eq('id', id)
      .select()
      .single();
  },

  // Delete video testimonial
  async delete(id: string) {
    return await supabase
      .from('video_testimonials')
      .delete()
      .eq('id', id);
  },
};

/**
 * FAQ API
 */
export const faqAPI = {
  // Get all active FAQs
  async getAll() {
    return await supabase
      .from('faq')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Get FAQs by category
  async getByCategory(category: string) {
    return await supabase
      .from('faq')
      .select('*')
      .eq('category', category)
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Create new FAQ
  async create(faq: FAQInsert) {
    return await supabase
      .from('faq')
      .insert([faq])
      .select()
      .single();
  },

  // Update FAQ
  async update(id: string, faq: FAQUpdate) {
    return await supabase
      .from('faq')
      .update(faq)
      .eq('id', id)
      .select()
      .single();
  },

  // Delete FAQ
  async delete(id: string) {
    return await supabase
      .from('faq')
      .delete()
      .eq('id', id);
  },
};

/**
 * Gallery API
 */
export const galleryAPI = {
  // Get all active gallery items
  async getAll() {
    return await supabase
      .from('gallery')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Get featured gallery items
  async getFeatured() {
    return await supabase
      .from('gallery')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('display_order', { ascending: true });
  },

  // Get gallery by category
  async getByCategory(category: string) {
    return await supabase
      .from('gallery')
      .select('*')
      .eq('category', category)
      .eq('is_active', true)
      .order('display_order', { ascending: true });
  },

  // Create new gallery item
  async create(item: GalleryInsert) {
    return await supabase
      .from('gallery')
      .insert([item])
      .select()
      .single();
  },

  // Update gallery item
  async update(id: string, item: GalleryUpdate) {
    return await supabase
      .from('gallery')
      .update(item)
      .eq('id', id)
      .select()
      .single();
  },

  // Delete gallery item
  async delete(id: string) {
    return await supabase
      .from('gallery')
      .delete()
      .eq('id', id);
  },
};

/**
 * Contact Submissions API
 */
export const contactAPI = {
  // Submit contact form
  async submit(contact: ContactInsert) {
    return await supabase
      .from('contact_submissions')
      .insert([contact])
      .select()
      .single();
  },

  // Get all submissions (admin only)
  async getAll() {
    return await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });
  },

  // Get submissions by status
  async getByStatus(status: 'new' | 'read' | 'replied' | 'archived') {
    return await supabase
      .from('contact_submissions')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false });
  },

  // Update submission status
  async updateStatus(id: string, status: 'new' | 'read' | 'replied' | 'archived', notes?: string) {
    const updateData: Partial<Tables['contact_submissions']['Update']> = { 
      status, 
      notes 
    };
    return await supabase
      .from('contact_submissions')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
  },
};

/**
 * Settings API
 */
export const settingsAPI = {
  // Get all settings
  async getAll() {
    return await supabase
      .from('settings')
      .select('*');
  },

  // Get setting by key
  async getByKey(key: string) {
    return await supabase
      .from('settings')
      .select('value')
      .eq('key', key)
      .single();
  },

  // Get settings by category
  async getByCategory(category: string) {
    return await supabase
      .from('settings')
      .select('*')
      .eq('category', category);
  },

  // Update setting
  async update(key: string, value: string) {
    const updateData: Partial<Tables['settings']['Update']> = { 
      value 
    };
    return await supabase
      .from('settings')
      .update(updateData)
      .eq('key', key)
      .select()
      .single();
  },

  // Create setting
  async create(setting: SettingInsert) {
    return await supabase
      .from('settings')
      .insert([setting])
      .select()
      .single();
  },
};

export default supabase;
