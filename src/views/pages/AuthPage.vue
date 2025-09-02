<!-- LoginPage.vue - Dedicated Login Component -->
<template>
  <v-container fluid class="fill-height auth-container">
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="12" sm="10" md="6" lg="5" xl="4">
        <div class="auth-wrapper">
          <!-- Brand Logo Section -->
          <div class="brand-section text-center mb-8">
            <v-avatar
              size="80"
              class="mb-4 brand-logo"
            >
              <v-icon size="40" color="white">mdi-storefront</v-icon>
            </v-avatar>
            <h1 class="text-h3 font-weight-bold text-white mb-2">ShopVibe</h1>
            <p class="text-subtitle-1 text-white opacity-90">Welcome Back!</p>
          </div>

          <v-card
            class="auth-card elevation-24"
            rounded="xl"
          >
            <v-card-text class="pa-8">
              <!-- Page Header -->
              <div class="form-header mb-8 text-center">
                <h2 class="text-h4 font-weight-bold mb-2">Sign In</h2>
                <p class="text-body-1 text-medium-emphasis">Continue your shopping journey</p>
              </div>

              <!-- Status Messages -->
              <transition name="fade" mode="out-in">
                <v-alert
                  v-if="authStore.error"
                  type="error"
                  variant="tonal"
                  rounded="lg"
                  closable
                  class="mb-6 modern-alert"
                  @click:close="authStore.clearError"
                >
                  <template #prepend>
                    <v-icon>mdi-alert-circle</v-icon>
                  </template>
                  {{ authStore.error }}
                </v-alert>
              </transition>

              <transition name="fade" mode="out-in">
                <v-alert
                  v-if="successMessage"
                  type="success"
                  variant="tonal"
                  rounded="lg"
                  closable
                  class="mb-6 modern-alert"
                  @click:close="successMessage = ''"
                >
                  <template #prepend>
                    <v-icon>mdi-check-circle</v-icon>
                  </template>
                  {{ successMessage }}
                </v-alert>
              </transition>

              <!-- Login Form -->
              <v-form
                ref="loginForm"
                v-model="loginValid"
                @submit.prevent="handleLogin"
                class="modern-form"
              >
                <div class="form-group mb-6">
                  <v-text-field
                    v-model="loginData.email"
                    label="Email or Username"
                    prepend-inner-icon="mdi-account"
                    type="text"
                    variant="outlined"
                    :rules="emailRules"
                    density="comfortable"
                    rounded="lg"
                    required
                    class="modern-input"
                    color="primary"
                    autofocus
                  />
                </div>

                <div class="form-group mb-6">
                  <v-text-field
                    v-model="loginData.password"
                    label="Password"
                    prepend-inner-icon="mdi-lock"
                    :type="showPassword ? 'text' : 'password'"
                    :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    variant="outlined"
                    :rules="passwordRules"
                    density="comfortable"
                    rounded="lg"
                    required
                    class="modern-input"
                    color="primary"
                    @click:append-inner="showPassword = !showPassword"
                  />
                </div>

                <div class="d-flex justify-space-between align-center mb-6">
                  <v-checkbox
                    v-model="rememberMe"
                    label="Remember me"
                    color="primary"
                    density="compact"
                    hide-details
                  />
                  <router-link
                    to="/forgot-password"
                    class="text-decoration-none"
                  >
                    <v-btn
                      variant="text"
                      color="primary"
                      size="small"
                      class="text-capitalize"
                    >
                      Forgot Password?
                    </v-btn>
                  </router-link>
                </div>

                <v-btn
                  type="submit"
                  color="primary"
                  size="x-large"
                  block
                  rounded="lg"
                  :loading="authStore.loading"
                  :disabled="!loginValid"
                  class="mb-6 modern-btn"
                  elevation="2"
                >
                  <v-icon start>mdi-login</v-icon>
                  Sign In to ShopVibe
                </v-btn>

                <!-- Social Login -->
                <div class="social-login">
                  <div class="divider mb-4">
                    <span class="divider-text">Or continue with</span>
                  </div>
                  
                  <div class="social-buttons">
                    <v-btn
                      variant="outlined"
                      rounded="lg"
                      class="social-btn"
                      @click="handleSocialLogin('google')"
                      :disabled="authStore.loading"
                    >
                      <v-icon color="red">mdi-google</v-icon>
                    </v-btn>
                    
                    <v-btn
                      variant="outlined"
                      rounded="lg"
                      class="social-btn"
                      @click="handleSocialLogin('facebook')"
                      :disabled="authStore.loading"
                    >
                      <v-icon color="blue">mdi-facebook</v-icon>
                    </v-btn>
                    
                    <v-btn
                      variant="outlined"
                      rounded="lg"
                      class="social-btn"
                      @click="handleSocialLogin('apple')"
                      :disabled="authStore.loading"
                    >
                      <v-icon color="black">mdi-apple</v-icon>
                    </v-btn>
                  </div>
                </div>

                <!-- Registration Link -->
                <div class="text-center mt-6">
                  <p class="text-body-2 text-medium-emphasis mb-2">
                    Don't have an account?
                  </p>
                  <router-link to="/register" class="text-decoration-none">
                    <v-btn
                      variant="outlined"
                      color="primary"
                      rounded="lg"
                      class="text-capitalize"
                    >
                      <v-icon start>mdi-account-plus</v-icon>
                      Create New Account
                    </v-btn>
                  </router-link>
                </div>
              </v-form>
            </v-card-text>
          </v-card>

          <!-- Footer -->
          <div class="auth-footer text-center mt-6">
            <p class="text-body-2 text-white opacity-80">
              © 2024 ShopVibe. All rights reserved.
            </p>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// Reactive state
const loginValid = ref(false)
const successMessage = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)

// Form refs
const loginForm = ref(null)

// Form data
const loginData = ref({
  email: '',
  password: ''
})

// Validation rules
const emailRules = [
  v => !!v || 'Email or username is required',
  v => v.length >= 3 || 'Must be at least 3 characters'
]

const passwordRules = [
  v => !!v || 'Password is required',
  v => v.length >= 6 || 'Password must be at least 6 characters'
]

// Methods
const handleLogin = async () => {
  if (!loginForm.value) return
  
  const { valid } = await loginForm.value.validate()
  if (!valid) return

  try {
    const result = await authStore.login({
      ...loginData.value,
      remember: rememberMe.value
    })
    
    if (result.success) {
      successMessage.value = `Welcome back! Redirecting to your dashboard...`
      
      // Clear form
      loginData.value = { email: '', password: '' }
      
      // Handle redirect
      const redirectTo = route.query.redirect || result.redirect || getDefaultRedirect()
      
      // Navigate with delay for better UX
      setTimeout(() => {
        router.push(redirectTo)
      }, 1500)
    }
  } catch (error) {
    console.error('Login error:', error)
  }
}

const handleSocialLogin = async (provider) => {
  try {
    // Implement social login logic here
    console.log(`Social login with ${provider}`)
    
    // Example: redirect to OAuth provider
    // window.location.href = `/api/auth/${provider}`
    
    // Or use a popup window
    // const popup = window.open(`/api/auth/${provider}`, 'social-login', 'width=500,height=600')
    
  } catch (error) {
    console.error(`${provider} login error:`, error)
  }
}

const getDefaultRedirect = () => {
  if (authStore.isAdmin) return '/admin/dashboard'
  if (authStore.isVendor) return '/vendor/dashboard'
  return '/dashboard'
}

// Handle query parameters for pre-filled data
const handleQueryParams = () => {
  if (route.query.email) {
    loginData.value.email = route.query.email
  }
  if (route.query.message) {
    successMessage.value = route.query.message
  }
}

// Watchers
watch(() => route.query, handleQueryParams, { immediate: true })

// Lifecycle
onMounted(() => {
  // Clear any existing errors
  authStore.clearError()
  
  // Handle query parameters
  handleQueryParams()
  
  // Load user if already authenticated
  authStore.loadUser()
  
  // Redirect if already logged in
  if (authStore.isAuthenticated) {
    const redirectTo = route.query.redirect || getDefaultRedirect()
    router.push(redirectTo)
  }
})
</script>

<style scoped>
.auth-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  position: relative;
}

.auth-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
}

.auth-wrapper {
  position: relative;
  z-index: 1;
}

.brand-logo {
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.auth-card {
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
}

.form-header {
  text-align: center;
}

.modern-form {
  position: relative;
}

.form-group {
  position: relative;
}

.modern-input :deep(.v-field) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.modern-input :deep(.v-field--focused) {
  box-shadow: 0 4px 20px rgba(25, 118, 210, 0.15);
}

.modern-btn {
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0.5px;
  position: relative;
  overflow: hidden;
}

.modern-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.modern-btn:hover::before {
  left: 100%;
}

.modern-alert {
  border-left: 4px solid currentColor;
}

.divider {
  position: relative;
  text-align: center;
  margin: 24px 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e0e0e0;
}

.divider-text {
  background: white;
  padding: 0 16px;
  color: #666;
  font-size: 14px;
  position: relative;
  z-index: 1;
}

.social-buttons {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.social-btn {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border: 2px solid #f5f5f5;
  transition: all 0.3s ease;
}

.social-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.auth-footer {
  position: relative;
  z-index: 1;
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .auth-card {
    margin: 16px;
  }
  
  .brand-section {
    margin-bottom: 32px;
  }
  
  .brand-section h1 {
    font-size: 2rem;
  }
  
  .social-buttons {
    gap: 8px;
  }
  
  .social-btn {
    width: 44px;
    height: 44px;
    min-width: 44px;
  }
}

@media (max-width: 480px) {
  .form-header h2 {
    font-size: 1.5rem;
  }
}
</style>