// ============================================
// SUPABASE DATABASE TYPES
// Auto-generated TypeScript types untuk Supabase
// ============================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      blog_posts: {
        Row: {
          id: string
          slug: string
          title: string
          category: string
          image: string | null
          content: string | null
          excerpt: string | null
          author: string
          published_date: string
          updated_at: string
          is_published: boolean
          views: number
          created_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          category: string
          image?: string | null
          content?: string | null
          excerpt?: string | null
          author?: string
          published_date?: string
          updated_at?: string
          is_published?: boolean
          views?: number
          created_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          category?: string
          image?: string | null
          content?: string | null
          excerpt?: string | null
          author?: string
          published_date?: string
          updated_at?: string
          is_published?: boolean
          views?: number
          created_at?: string
        }
      }
      services: {
        Row: {
          id: string
          slug: string
          title: string
          description: string
          icon: string | null
          image: string | null
          features: Json | null
          price_info: string | null
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          description: string
          icon?: string | null
          image?: string | null
          features?: Json | null
          price_info?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          description?: string
          icon?: string | null
          image?: string | null
          features?: Json | null
          price_info?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      testimonials: {
        Row: {
          id: string
          name: string
          company: string | null
          role: string | null
          quote: string
          rating: number
          image: string | null
          display_order: number
          is_featured: boolean
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          company?: string | null
          role?: string | null
          quote: string
          rating?: number
          image?: string | null
          display_order?: number
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          company?: string | null
          role?: string | null
          quote?: string
          rating?: number
          image?: string | null
          display_order?: number
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      video_testimonials: {
        Row: {
          id: string
          name: string
          company: string | null
          role: string | null
          video_url: string
          thumbnail: string | null
          description: string | null
          duration: string | null
          display_order: number
          is_featured: boolean
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          company?: string | null
          role?: string | null
          video_url: string
          thumbnail?: string | null
          description?: string | null
          duration?: string | null
          display_order?: number
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          company?: string | null
          role?: string | null
          video_url?: string
          thumbnail?: string | null
          description?: string | null
          duration?: string | null
          display_order?: number
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      faq: {
        Row: {
          id: string
          question: string
          answer: string
          category: string
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          question: string
          answer: string
          category?: string
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          question?: string
          answer?: string
          category?: string
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      gallery: {
        Row: {
          id: string
          title: string
          description: string | null
          image: string
          category: string
          display_order: number
          is_featured: boolean
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          image: string
          category?: string
          display_order?: number
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          image?: string
          category?: string
          display_order?: number
          is_featured?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      clients: {
        Row: {
          id: string
          company_name: string
          address: string | null
          industry: string | null
          logo: string | null
          website: string | null
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_name: string
          address?: string | null
          industry?: string | null
          logo?: string | null
          website?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_name?: string
          address?: string | null
          industry?: string | null
          logo?: string | null
          website?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      contact_submissions: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          company: string | null
          subject: string | null
          message: string
          status: 'new' | 'read' | 'replied' | 'archived'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          company?: string | null
          subject?: string | null
          message: string
          status?: 'new' | 'read' | 'replied' | 'archived'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          company?: string | null
          subject?: string | null
          message?: string
          status?: 'new' | 'read' | 'replied' | 'archived'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      settings: {
        Row: {
          id: string
          key: string
          value: string | null
          type: 'text' | 'number' | 'boolean' | 'json' | 'image'
          category: string
          description: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value?: string | null
          type?: 'text' | 'number' | 'boolean' | 'json' | 'image'
          category?: string
          description?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: string | null
          type?: 'text' | 'number' | 'boolean' | 'json' | 'image'
          category?: string
          description?: string | null
          updated_at?: string
        }
      }
      admin_users: {
        Row: {
          id: string
          email: string
          password_hash: string
          full_name: string
          role: 'super_admin' | 'admin' | 'editor'
          is_active: boolean
          last_login: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          password_hash: string
          full_name: string
          role?: 'super_admin' | 'admin' | 'editor'
          is_active?: boolean
          last_login?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          password_hash?: string
          full_name?: string
          role?: 'super_admin' | 'admin' | 'editor'
          is_active?: boolean
          last_login?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      activity_logs: {
        Row: {
          id: string
          admin_id: string | null
          action: string
          table_name: string | null
          record_id: string | null
          old_data: Json | null
          new_data: Json | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          admin_id?: string | null
          action: string
          table_name?: string | null
          record_id?: string | null
          old_data?: Json | null
          new_data?: Json | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          admin_id?: string | null
          action?: string
          table_name?: string | null
          record_id?: string | null
          old_data?: Json | null
          new_data?: Json | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      blog_posts_stats: {
        Row: {
          id: string
          slug: string
          title: string
          category: string
          image: string | null
          content: string | null
          excerpt: string | null
          author: string
          published_date: string
          updated_at: string
          is_published: boolean
          views: number
          created_at: string
          comment_count: number
        }
      }
      testimonials_summary: {
        Row: {
          total_testimonials: number
          average_rating: number
          featured_count: number
        }
      }
    }
    Functions: {
      update_updated_at_column: {
        Args: Record<string, never>
        Returns: unknown
      }
    }
    Enums: {
      contact_status: 'new' | 'read' | 'replied' | 'archived'
      admin_role: 'super_admin' | 'admin' | 'editor'
      setting_type: 'text' | 'number' | 'boolean' | 'json' | 'image'
    }
  }
}

// Helper types untuk kemudahan penggunaan
export type BlogPost = Database['public']['Tables']['blog_posts']['Row']
export type BlogPostInsert = Database['public']['Tables']['blog_posts']['Insert']
export type BlogPostUpdate = Database['public']['Tables']['blog_posts']['Update']

export type Service = Database['public']['Tables']['services']['Row']
export type ServiceInsert = Database['public']['Tables']['services']['Insert']
export type ServiceUpdate = Database['public']['Tables']['services']['Update']

export type Testimonial = Database['public']['Tables']['testimonials']['Row']
export type TestimonialInsert = Database['public']['Tables']['testimonials']['Insert']
export type TestimonialUpdate = Database['public']['Tables']['testimonials']['Update']

export type VideoTestimonial = Database['public']['Tables']['video_testimonials']['Row']
export type VideoTestimonialInsert = Database['public']['Tables']['video_testimonials']['Insert']
export type VideoTestimonialUpdate = Database['public']['Tables']['video_testimonials']['Update']

export type FAQ = Database['public']['Tables']['faq']['Row']
export type FAQInsert = Database['public']['Tables']['faq']['Insert']
export type FAQUpdate = Database['public']['Tables']['faq']['Update']

export type GalleryItem = Database['public']['Tables']['gallery']['Row']
export type GalleryItemInsert = Database['public']['Tables']['gallery']['Insert']
export type GalleryItemUpdate = Database['public']['Tables']['gallery']['Update']

export type Client = Database['public']['Tables']['clients']['Row']
export type ClientInsert = Database['public']['Tables']['clients']['Insert']
export type ClientUpdate = Database['public']['Tables']['clients']['Update']

export type ContactSubmission = Database['public']['Tables']['contact_submissions']['Row']
export type ContactSubmissionInsert = Database['public']['Tables']['contact_submissions']['Insert']
export type ContactSubmissionUpdate = Database['public']['Tables']['contact_submissions']['Update']

export type Setting = Database['public']['Tables']['settings']['Row']
export type SettingInsert = Database['public']['Tables']['settings']['Insert']
export type SettingUpdate = Database['public']['Tables']['settings']['Update']

export type AdminUser = Database['public']['Tables']['admin_users']['Row']
export type AdminUserInsert = Database['public']['Tables']['admin_users']['Insert']
export type AdminUserUpdate = Database['public']['Tables']['admin_users']['Update']

export type ActivityLog = Database['public']['Tables']['activity_logs']['Row']
export type ActivityLogInsert = Database['public']['Tables']['activity_logs']['Insert']
export type ActivityLogUpdate = Database['public']['Tables']['activity_logs']['Update']
