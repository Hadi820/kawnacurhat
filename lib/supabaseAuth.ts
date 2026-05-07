// ============================================
// SUPABASE AUTHENTICATION
// Helper functions untuk authentication
// ============================================

import { supabase } from './supabaseClient';
import type { User, Session } from '@supabase/supabase-js';

// ============================================
// AUTH FUNCTIONS
// ============================================

/**
 * Login dengan email dan password
 */
export async function signIn(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    return { user: data.user, session: data.session, error: null };
  } catch (error: any) {
    console.error('Error signing in:', error.message);
    return { user: null, session: null, error };
  }
}

/**
 * Logout
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error: any) {
    console.error('Error signing out:', error.message);
    return { error };
  }
}

/**
 * Get current user
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error: any) {
    console.error('Error getting current user:', error.message);
    return null;
  }
}

/**
 * Get current session
 */
export async function getCurrentSession(): Promise<Session | null> {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  } catch (error: any) {
    console.error('Error getting session:', error.message);
    return null;
  }
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getCurrentSession();
  return session !== null;
}

/**
 * Register new user (untuk admin baru)
 */
export async function signUp(email: string, password: string, fullName: string) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) throw error;

    return { user: data.user, error: null };
  } catch (error: any) {
    console.error('Error signing up:', error.message);
    return { user: null, error };
  }
}

/**
 * Reset password - kirim email reset
 */
export async function resetPassword(email: string) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });

    if (error) throw error;

    return { error: null };
  } catch (error: any) {
    console.error('Error resetting password:', error.message);
    return { error };
  }
}

/**
 * Update password
 */
export async function updatePassword(newPassword: string) {
  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) throw error;

    return { error: null };
  } catch (error: any) {
    console.error('Error updating password:', error.message);
    return { error };
  }
}

/**
 * Subscribe to auth state changes
 */
export function onAuthStateChange(callback: (user: User | null) => void) {
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null);
  });
}

// ============================================
// ADMIN USER MANAGEMENT
// ============================================

/**
 * Get admin user profile dari tabel admin_users
 */
export async function getAdminProfile(userId: string) {
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;

    return { profile: data, error: null };
  } catch (error: any) {
    console.error('Error getting admin profile:', error.message);
    return { profile: null, error };
  }
}

/**
 * Create admin user profile
 */
export async function createAdminProfile(
  userId: string,
  email: string,
  fullName: string,
  role: 'super_admin' | 'admin' | 'editor' = 'admin'
) {
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .insert([
        {
          id: userId,
          email,
          full_name: fullName,
          role,
          password_hash: '', // Tidak perlu karena sudah di Supabase Auth
          is_active: true,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return { profile: data, error: null };
  } catch (error: any) {
    console.error('Error creating admin profile:', error.message);
    return { profile: null, error };
  }
}

/**
 * Update last login timestamp
 */
export async function updateLastLogin(userId: string) {
  try {
    const { error } = await supabase
      .from('admin_users')
      .update({ last_login: new Date().toISOString() })
      .eq('id', userId);

    if (error) throw error;

    return { error: null };
  } catch (error: any) {
    console.error('Error updating last login:', error.message);
    return { error };
  }
}

/**
 * Check if user has admin access
 */
export async function hasAdminAccess(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .select('is_active, role')
      .eq('id', userId)
      .single();

    if (error) throw error;

    return data?.is_active === true;
  } catch (error: any) {
    console.error('Error checking admin access:', error.message);
    return false;
  }
}

/**
 * Get admin role
 */
export async function getAdminRole(userId: string): Promise<string | null> {
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .select('role')
      .eq('id', userId)
      .single();

    if (error) throw error;

    return data?.role || null;
  } catch (error: any) {
    console.error('Error getting admin role:', error.message);
    return null;
  }
}

// ============================================
// ACTIVITY LOGGING
// ============================================

/**
 * Log admin activity
 */
export async function logActivity(
  adminId: string,
  action: string,
  tableName?: string,
  recordId?: string,
  oldData?: any,
  newData?: any
) {
  try {
    const { error } = await supabase
      .from('activity_logs')
      .insert([
        {
          admin_id: adminId,
          action,
          table_name: tableName,
          record_id: recordId,
          old_data: oldData,
          new_data: newData,
          ip_address: null, // Bisa diisi dari request
          user_agent: navigator.userAgent,
        },
      ]);

    if (error) throw error;

    return { error: null };
  } catch (error: any) {
    console.error('Error logging activity:', error.message);
    return { error };
  }
}

/**
 * Get activity logs untuk admin
 */
export async function getActivityLogs(adminId?: string, limit: number = 50) {
  try {
    let query = supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (adminId) {
      query = query.eq('admin_id', adminId);
    }

    const { data, error } = await query;

    if (error) throw error;

    return { logs: data, error: null };
  } catch (error: any) {
    console.error('Error getting activity logs:', error.message);
    return { logs: [], error };
  }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Format error message untuk user
 */
export function getAuthErrorMessage(error: any): string {
  if (!error) return 'Terjadi kesalahan yang tidak diketahui';

  const message = error.message || error.toString();

  // Map common error messages ke Bahasa Indonesia
  const errorMap: { [key: string]: string } = {
    'Invalid login credentials': 'Email atau password salah',
    'Email not confirmed': 'Email belum dikonfirmasi',
    'User already registered': 'Email sudah terdaftar',
    'Password should be at least 6 characters': 'Password minimal 6 karakter',
    'Unable to validate email address': 'Format email tidak valid',
    'Email rate limit exceeded': 'Terlalu banyak percobaan, coba lagi nanti',
    'Invalid email or password': 'Email atau password salah',
  };

  // Cari error message yang cocok
  for (const [key, value] of Object.entries(errorMap)) {
    if (message.includes(key)) {
      return value;
    }
  }

  return message;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): {
  valid: boolean;
  message: string;
} {
  if (password.length < 6) {
    return { valid: false, message: 'Password minimal 6 karakter' };
  }

  if (password.length < 8) {
    return { valid: true, message: 'Password cukup kuat' };
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const strength = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;

  if (strength >= 3) {
    return { valid: true, message: 'Password sangat kuat' };
  } else if (strength >= 2) {
    return { valid: true, message: 'Password kuat' };
  } else {
    return { valid: true, message: 'Password cukup kuat' };
  }
}

export default {
  signIn,
  signOut,
  getCurrentUser,
  getCurrentSession,
  isAuthenticated,
  signUp,
  resetPassword,
  updatePassword,
  onAuthStateChange,
  getAdminProfile,
  createAdminProfile,
  updateLastLogin,
  hasAdminAccess,
  getAdminRole,
  logActivity,
  getActivityLogs,
  getAuthErrorMessage,
  isValidEmail,
  isValidPassword,
};
