App.vue
<template>
  <v-app>
    <!-- Navigation Bar -->
    <v-app-bar
      v-if="authStore.isAuthenticated"
      app
      color="primary"
      dark
      elevation="2"
    >
      <v-app-bar-title>
        <v-icon size="large" class="me-2">mdi-store</v-icon>
        Your App
      </v-app-bar-title>

      <v-spacer />

      <!-- Navigation Menu -->
      <v-btn
        v-if="!authStore.isAdmin"
        to="/"
        variant="text"
        prepend-icon="mdi-home"
      >
        Home
      </v-btn>

      <v-btn
        v-if="authStore.isAdmin"
        to="/admin"
        variant="text"
        prepend-icon="mdi-view-dashboard"
      >
        Admin
      </v-btn>

      <!-- User Menu -->
      <v-menu>
        <template #activator="{ props }">
          <v-btn
            v-bind="props"
            icon
            class="ms-2"
          >
            <v-avatar size="36">
              <v-icon>mdi-account</v-icon>
            </v-avatar>
          </v-btn>
        </template>

        <v-list>
          <v-list-item
            :title="authStore.user?.name || 'User'"
            :subtitle="authStore.user?.email"
          >
            <template #prepend>
              <v-avatar size="40">
                <v-icon>mdi-account</v-icon>
              </v-avatar>
            </template>
          </v-list-item>

          <v-divider />

          <v-list-item
            to="/profile"
            prepend-icon="mdi-account-edit"
            title="Profile"
          />

          <v-list-item
            prepend-icon="mdi-logout"
            title="Logout"
            @click="handleLogout"
          />
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <router-view />
    </v-main>

    <!-- Loading Overlay -->
    <v-overlay
      v-model="authStore.loading"
      contained
      class="align-center justify-center"
    >
      <v-progress-circular
        indeterminate
        size="64"
        color="primary"
      />
    </v-overlay>
  </v-app>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../src/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  const result = await authStore.logout()
  if (result.success) {
    router.push('/auth')
  }
}

// Check authentication status on app mount
onMounted(async () => {
  // Try to refresh token to maintain session
  if (!authStore.isAuthenticated) {
    await authStore.refreshToken()
  }
})
</script>

<style>
/* Global styles */
.v-application {
  font-family: 'Roboto', sans-serif;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
