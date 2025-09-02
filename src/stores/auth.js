// stores/auth.js - Fixed Authentication Store
import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "../plugins/axios";
import Cookies from "js-cookie";

// Define auth store
export const useAuthStore = defineStore("auth", () => {
  // State
  const user = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const token = ref(null);

  // Getters (computed properties)
  const isAuthenticated = computed(() => !!user.value && !!token.value);
  const isAdmin = computed(() => user.value?.role === "admin");
  const isCustomer = computed(() => user.value?.role === "customer");
  const isVendor = computed(() => user.value?.role === "vendor");

  // Actions
  const login = async (credentials) => {
    loading.value = true;
    error.value = null;
    
    try {
      const response = await api.post("/api/login", credentials);
      
      // Extract data from response
      const { user: userData, token: authToken, message, redirect } = response.data;
      
      // Set user and token
      user.value = userData;
      token.value = authToken;
      
      // Store in cookies with appropriate expiration
      const cookieOptions = {
        expires: credentials.remember ? 30 : 1, // 30 days if remember, 1 day otherwise
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
      };
      
      Cookies.set("auth_user", JSON.stringify(userData), cookieOptions);
      Cookies.set("auth_token", authToken, cookieOptions);
      
      // Set default authorization header
      if (authToken) {
        api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
      }
      
      // Determine redirect path based on user role
      const redirectPath = redirect || getDefaultRedirect(userData.role);
      
      return {
        success: true,
        message: message || "Login successful!",
        redirect: redirectPath,
      };
    } catch (err) {
      // Enhanced error handling
      console.error('Login error:', err);
      
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          err.message ||
                          "Login failed. Please try again.";
      
      error.value = errorMessage;
      
      // Clear any stored data on failure
      user.value = null;
      token.value = null;
      Cookies.remove("auth_user");
      Cookies.remove("auth_token");
      delete api.defaults.headers.common['Authorization'];
      
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      loading.value = false;
    }
  };

  const register = async (userData) => {
    loading.value = true;
    error.value = null;
    
    try {
      const response = await api.post('/api/register', userData);
      
      return {
        success: true,
        user: response.data.user,
        message: response.data.message || "Registration successful! Please sign in."
      };
    } catch (err) {
      console.error('Registration error:', err);
      
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          "Registration failed. Please try again.";
      
      error.value = errorMessage;
      
      return {
        success: false,
        message: errorMessage,
        errors: err.response?.data?.errors || {}
      };
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    loading.value = true;
    
    try {
      // Try to notify backend, but don't fail if it's not available
      if (token.value) {
        await api.post('/api/logout');
      }
    } catch (err) {
      console.warn('Logout API call failed:', err.message);
    } finally {
      // Always clear local state regardless of API call result
      user.value = null;
      token.value = null;
      error.value = null;
      
      // Clear cookies
      Cookies.remove("auth_user");
      Cookies.remove("auth_token");
      
      // Remove authorization header
      delete api.defaults.headers.common['Authorization'];
      
      loading.value = false;
    }
    
    return {
      success: true,
      message: 'Successfully logged out'
    };
  };

  const refreshToken = async () => {
    try {
      const response = await api.post('/api/refresh-token');
      
      if (response.data.token) {
        token.value = response.data.token;
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        Cookies.set("auth_token", response.data.token, { expires: 1 });
      }
      
      return { success: true };
    } catch (err) {
      console.error('Token refresh failed:', err);
      user.value = null;
      token.value = null;
      Cookies.remove("auth_user");
      Cookies.remove("auth_token");
      delete api.defaults.headers.common['Authorization'];
      
      return { success: false };
    }
  };

  // Utility function to get default redirect based on role
  const getDefaultRedirect = (role) => {
    switch (role) {
      case 'admin':
        return '/admin/dashboard';
      case 'customer':
        return '/dashboard';
      default:
        return '/dashboard';
    }
  };

  // Utility function to clear error
  const clearError = () => {
    error.value = null;
  };

  // Load user from cookie on app init
  const loadUser = () => {
    const savedUser = Cookies.get("auth_user");
    const savedToken = Cookies.get("auth_token");
    
    if (savedUser && savedToken) {
      try {
        user.value = JSON.parse(savedUser);
        token.value = savedToken;
        
        // Set authorization header
        api.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
      } catch (err) {
        console.error('Failed to load user from cookie:', err);
        // Clear invalid data
        Cookies.remove("auth_user");
        Cookies.remove("auth_token");
      }
    }
  };

  // Initialize user on store creation
  loadUser();

  // Return state, getters, and actions
  return {
    // State
    user,
    loading,
    error,
    token,

    // Getters
    isAuthenticated,
    isAdmin,
    isCustomer,

    // Actions
    login,
    register,
    logout,
    refreshToken,
    clearError,
    loadUser
  };
});