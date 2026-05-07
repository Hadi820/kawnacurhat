// ============================================
// useAuth Hook
// React hook untuk authentication
// ============================================

import { useState, useEffect } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  signIn as authSignIn,
  signOut as authSignOut,
  getCurrentUser,
  onAuthStateChange,
  getAdminProfile,
  updateLastLogin,
  hasAdminAccess,
  getAdminRole,
} from '../lib/supabaseAuth';

interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'admin' | 'editor';
  is_active: boolean;
  last_login: string | null;
  created_at: string;
  updated_at: string;
}

interface UseAuthReturn {
  user: User | null;
  profile: AdminProfile | null;
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  role: string | null;
  signIn: (email: string, password: string) => Promise<{
    success: boolean;
    error: string | null;
  }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  // Load user on mount
  useEffect(() => {
    loadUser();

    // Subscribe to auth changes
    const { data: { subscription } } = onAuthStateChange((user) => {
      setUser(user);
      if (user) {
        loadProfile(user.id);
      } else {
        setProfile(null);
        setIsAdmin(false);
        setRole(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loadUser = async () => {
    try {
      setLoading(true);
      const currentUser = await getCurrentUser();
      setUser(currentUser);

      if (currentUser) {
        await loadProfile(currentUser.id);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProfile = async (userId: string) => {
    try {
      // Get admin profile
      const { profile: adminProfile } = await getAdminProfile(userId);
      setProfile(adminProfile);

      // Check admin access
      const hasAccess = await hasAdminAccess(userId);
      setIsAdmin(hasAccess);

      // Get role
      const userRole = await getAdminRole(userId);
      setRole(userRole);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const signIn = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error: string | null }> => {
    try {
      const { user: authUser, error } = await authSignIn(email, password);

      if (error) {
        return { success: false, error: error.message };
      }

      if (!authUser) {
        return { success: false, error: 'Login gagal' };
      }

      // Check if user has admin access
      const hasAccess = await hasAdminAccess(authUser.id);
      if (!hasAccess) {
        await authSignOut();
        return { success: false, error: 'Anda tidak memiliki akses admin' };
      }

      // Update last login
      await updateLastLogin(authUser.id);

      // Load profile
      await loadProfile(authUser.id);

      return { success: true, error: null };
    } catch (error: any) {
      console.error('Error signing in:', error);
      return { success: false, error: error.message || 'Terjadi kesalahan' };
    }
  };

  const signOut = async () => {
    try {
      await authSignOut();
      setUser(null);
      setProfile(null);
      setIsAdmin(false);
      setRole(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await loadProfile(user.id);
    }
  };

  return {
    user,
    profile,
    loading,
    isAuthenticated: user !== null,
    isAdmin,
    role,
    signIn,
    signOut,
    refreshProfile,
  };
}

export default useAuth;
