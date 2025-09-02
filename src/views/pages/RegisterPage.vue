<!-- RegisterPage.vue - Dedicated Registration Component -->
<template>
  <v-container fluid class="fill-height auth-container">
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="12" sm="10" md="8" lg="6" xl="5">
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
            <p class="text-subtitle-1 text-white opacity-90">Join Our Shopping Community</p>
          </div>

          <v-card
            class="auth-card elevation-24"
            rounded="xl"
          >
            <v-card-text class="pa-8">
              <!-- Page Header -->
              <div class="form-header mb-6 text-center">
                <h2 class="text-h4 font-weight-bold mb-2">Create Account</h2>
                <p class="text-body-1 text-medium-emphasis">Start your shopping journey today</p>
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

              <!-- Registration Form -->
              <v-form
                ref="registerForm"
                v-model="registerValid"
                @submit.prevent="handleRegister"
                class="modern-form"
              >
                <!-- Personal Information -->
                <div class="form-section mb-6">
                  <h3 class="text-h6 mb-4 text-primary">Personal Information</h3>
                  
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="registerData.name"
                        label="Full Name"
                        prepend-inner-icon="mdi-account"
                        variant="outlined"
                        :rules="nameRules"
                        :error-messages="validationErrors.name"
                        density="comfortable"
                        rounded="lg"
                        required
                        class="modern-input"
                        color="primary"
                        autofocus
                      />
                    </v-col>
                    
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="registerData.username"
                        label="Username"
                        prepend-inner-icon="mdi-at"
                        variant="outlined"
                        :rules="usernameRules"
                        :error-messages="validationErrors.username"
                        density="comfortable"
                        rounded="lg"
                        required
                        class="modern-input"
                        color="primary"
                      />
                    </v-col>
                  </v-row>

                  <v-text-field
                    v-model="registerData.email"
                    label="Email Address"
                    prepend-inner-icon="mdi-email"
                    type="email"
                    variant="outlined"
                    :rules="emailRules"
                    :error-messages="validationErrors.email"
                    density="comfortable"
                    rounded="lg"
                    required
                    class="modern-input mb-4"
                    color="primary"
                  />

                  <v-text-field
                    v-model="registerData.phone_number"
                    label="Phone Number"
                    prepend-inner-icon="mdi-phone"
                    type="tel"
                    variant="outlined"
                    :rules="phoneRules"
                    :error-messages="validationErrors.phone_number"
                    density="comfortable"
                    rounded="lg"
                    required
                    class="modern-input mb-4"
                    color="primary"
                  />
                </div>

                <!-- Account Security -->
                <div class="form-section mb-6">
                  <h3 class="text-h6 mb-4 text-primary">Account Security</h3>
                  
                  <v-text-field
                    v-model="registerData.password"
                    label="Password"
                    prepend-inner-icon="mdi-lock"
                    :type="showPassword ? 'text' : 'password'"
                    :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    variant="outlined"
                    :rules="strongPasswordRules"
                    :error-messages="validationErrors.password"
                    density="comfortable"
                    rounded="lg"
                    required
                    class="modern-input mb-4 "
                    color="primary"
                    @click:append-inner="showPassword = !showPassword"
                    :append-inner-icon-props="{ color: 'grey-darken-1' }"
                  />

                  <v-text-field
                    v-model="registerData.password_confirmation"
                    label="Confirm Password"
                    prepend-inner-icon="mdi-lock-check"
                    :type="showConfirmPassword ? 'text' : 'password'"
                    :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    variant="outlined"
                    :rules="passwordConfirmRules"
                    density="comfortable"
                    rounded="lg"
                    required
                    class="modern-input mb-4"
                    color="primary"
                    @click:append-inner="showConfirmPassword = !showConfirmPassword"
                    :append-inner-icon-props="{ color: 'grey-darken-1' }"
                  />

                  <!-- Password Strength Indicator -->
                  <div v-if="registerData.password" class="password-strength mb-4">
                    <div class="d-flex align-center mb-2">
                      <span class="text-caption text-medium-emphasis">Password Strength:</span>
                      <v-chip
                        :color="passwordStrengthColor"
                        size="x-small"
                        class="ml-2"
                      >
                        {{ passwordStrengthText }}
                      </v-chip>
                    </div>
                    <v-progress-linear
                      :model-value="passwordStrengthScore"
                      :color="passwordStrengthColor"
                      rounded
                      height="4"
                    />
                  </div>
                </div>

                <!-- Account Type (if admin is creating account) -->
                <div v-if="showRoleSelection" class="form-section mb-6">
                  <h3 class="text-h6 mb-4 text-primary">Account Type</h3>
                  
                  <v-select
                    v-model="registerData.role"
                    label="Select Account Type"
                    prepend-inner-icon="mdi-account-cog"
                    :items="roleOptions"
                    variant="outlined"
                    density="comfortable"
                    rounded="lg"
                    class="modern-input"
                    color="primary"
                  />
                </div>

                <!-- Terms and Conditions -->
                <div class="form-section mb-6">
                  <v-checkbox
                    v-model="acceptTerms"
                    color="primary"
                    density="compact"
                    class="mb-2"
                  >
                    <template #label>
                      <span class="text-body-2">
                        I agree to the 
                        <v-btn variant="text" size="small" color="primary" class="pa-0 text-decoration-underline">
                          Terms of Service
                        </v-btn>
                        and 
                        <v-btn variant="text" size="small" color="primary" class="pa-0 text-decoration-underline">
                          Privacy Policy
                        </v-btn>
                      </span>
                    </template>
                  </v-checkbox>

                  <v-checkbox
                    v-model="acceptMarketing"
                    color="primary"
                    density="compact"
                  >
                    <template #label>
                      <span class="text-body-2">
                        I would like to receive promotional emails and updates
                      </span>
                    </template>
                  </v-checkbox>
                </div>

                <!-- Submit Button -->
                <v-btn
                  type="submit"
                  color="primary"
                  size="x-large"
                  block
                  rounded="lg"
                  :loading="authStore.loading"
                  :disabled="!registerValid || !acceptTerms"
                  class="mb-6 modern-btn"
                  elevation="2"
                >
                  <v-icon start>mdi-account-plus</v-icon>
                  Create My Account
                </v-btn>

                <!-- Login Link -->
                <div class="text-center">
                  <p class="text-body-2 text-medium-emphasis mb-2">
                    Already have an account?
                  </p>
                  <router-link to="/login" class="text-decoration-none">
                    <v-btn
                      variant="outlined"
                      color="primary"
                      rounded="lg"
                      class="text-capitalize"
                    >
                      <v-icon start>mdi-login</v-icon>
                      Sign In Instead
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
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import Cookies from 'js-cookie'

const router = useRouter()
const authStore = useAuthStore()

// Reactive state
const registerValid = ref(false)
const successMessage = ref('')
const validationErrors = ref({})
const acceptTerms = ref(false)
const acceptMarketing = ref(false)

// Password visibility toggles
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Form refs
const registerForm = ref(null)

// Form data
const registerData = ref({
  name: '',
  username: '',
  email: '',
  phone_number: '',
  password: '',
  password_confirmation: '',
  role: 'customer'
})

// Computed properties
const showRoleSelection = computed(() => {
  const storedUser = Cookies.get("auth_user");
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      return user.role === 'admin';
    } catch (e) {
      return false;
    }
  }
  return false;
})

const passwordStrengthScore = computed(() => {
  const password = registerData.value.password;
  if (!password) return 0;
  
  let score = 0;
  
  // Length check
  if (password.length >= 8) score += 20;
  if (password.length >= 12) score += 10;
  
  // Character diversity
  if (/[a-z]/.test(password)) score += 20;
  if (/[A-Z]/.test(password)) score += 20;
  if (/\d/.test(password)) score += 20;
  if (/[@$!%*?&]/.test(password)) score += 10;
  
  return Math.min(score, 100);
})

const passwordStrengthColor = computed(() => {
  const score = passwordStrengthScore.value;
  if (score < 40) return 'error';
  if (score < 70) return 'warning';
  return 'success';
})

const passwordStrengthText = computed(() => {
  const score = passwordStrengthScore.value;
  if (score < 40) return 'Weak';
  if (score < 70) return 'Medium';
  return 'Strong';
})

// Role options
const roleOptions = [
  { title: 'Customer', value: 'customer' },
  { title: 'Vendor', value: 'vendor' },
  { title: 'Admin', value: 'admin' }
]

// Enhanced validation rules
const nameRules = [
  v => !!v || 'Full name is required',
  v => v.length >= 2 || 'Name must be at least 2 characters',
  v => v.length <= 100 || 'Name must be less than 100 characters',
  v => /^[a-zA-Z\s]+$/.test(v) || 'Name can only contain letters and spaces'
]

const usernameRules = [
  v => !!v || 'Username is required',
  v => v.length >= 3 || 'Username must be at least 3 characters',
  v => v.length <= 30 || 'Username must be less than 30 characters',
  v => /^[a-zA-Z0-9_]+$/.test(v) || 'Username can only contain letters, numbers, and underscores',
  v => !/^\d+$/.test(v) || 'Username cannot be only numbers'
]

const emailRules = [
  v => !!v || 'Email is required',
  v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address'
]

const phoneRules = [
  v => !!v || 'Phone number is required',
  v => /^\+?[\d\s\-\(\)]{10,}$/.test(v) || 'Please enter a valid phone number'
]

const strongPasswordRules = [
  v => !!v || 'Password is required',
  v => v.length >= 8 || 'Password must be at least 8 characters',
  v => /(?=.*[a-z])/.test(v) || 'Password must contain at least one lowercase letter',
  v => /(?=.*[A-Z])/.test(v) || 'Password must contain at least one uppercase letter',
  v => /(?=.*\d)/.test(v) || 'Password must contain at least one number',
  v => /(?=.*[@$!%*?&])/.test(v) || 'Password must contain at least one special character (@$!%*?&)'
]

const passwordConfirmRules = [
  v => !!v || 'Password confirmation is required',
  v => v === registerData.value.password || 'Passwords do not match'
]

// Methods
const handleRegister = async () => {
  if (!registerForm.value) return
  
  const { valid } = await registerForm.value.validate()
  if (!valid || !acceptTerms.value) return

  // Clear previous validation errors
  validationErrors.value = {}
  
  try {
    // Prepare registration data
    const registrationPayload = {
      ...registerData.value,
      accept_marketing: acceptMarketing.value
    }
    
    const result = await authStore.register(registrationPayload)
    
    if (result.success) {
      successMessage.value = 'Account created successfully! Please check your email for verification.'
      
      // Reset form
      registerForm.value.reset()
      registerData.value = {
        name: '',
        username: '',
        email: '',
        phone_number: '',
        password: '',
        password_confirmation: '',
        role: 'customer'
      }
      acceptTerms.value = false
      acceptMarketing.value = false
      
      // Redirect to login page with success message
      setTimeout(() => {
        router.push({
          path: '/login',
          query: {
            message: 'Registration successful! Please sign in with your new account.',
            email: result.user?.email
          }
        })
      }, 2000)
    } else {
      // Handle validation errors
      if (result.errors && typeof result.errors === 'object') {
        validationErrors.value = result.errors
      }
    }
  } catch (error) {
    console.error('Registration error:', error)
  }
}

const clearValidationErrors = (field) => {
  if (validationErrors.value[field]) {
    delete validationErrors.value[field]
  }
}

// Lifecycle
onMounted(() => {
  // Clear any existing errors
  authStore.clearError()
  
  // Load user if already authenticated
  authStore.loadUser()
  
  // Redirect if already logged in
  if (authStore.isAuthenticated) {
    router.push('/dashboard')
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

.form-section {
  position: relative;
}

.form-section h3 {
  position: relative;
  padding-left: 16px;
}

.form-section h3::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 20px;
  background: currentColor;
  border-radius: 2px;
}

.modern-form {
  position: relative;
}

.modern-input :deep(.v-field) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.modern-input :deep(.v-field--focused) {
  box-shadow: 0 4px 20px rgba(25, 118, 210, 0.15);
}

.modern-input :deep(.v-field--error) {
  box-shadow: 0 4px 20px rgba(244, 67, 54, 0.15);
}

.password-strength {
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.05);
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
  
  .form-section h3 {
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .form-header h2 {
    font-size: 1.5rem;
  }
  
  .form-section {
    margin-bottom: 24px;
  }
}

/* Custom scrollbar for mobile */
@media (max-width: 768px) {
  .auth-container {
    overflow-y: auto;
  }
  
  .auth-container::-webkit-scrollbar {
    width: 4px;
  }
  
  .auth-container::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
  }
  
  .auth-container::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 2px;
  }
}
</style>