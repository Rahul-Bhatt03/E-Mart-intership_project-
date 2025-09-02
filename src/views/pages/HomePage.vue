<!-- views/Home.vue -->
<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="pa-6" elevation="2">
          <v-card-title class="text-h4 text-center mb-4">
            <v-icon size="large" class="me-2" color="primary">mdi-home</v-icon>
            Welcome Home!
          </v-card-title>
          
          <v-card-text>
            <v-alert
              type="success"
              variant="tonal"
              class="mb-4"
            >
              <v-alert-title>Login Successful!</v-alert-title>
              You are now logged in as {{ authStore.user?.name }}
            </v-alert>

            <v-row>
              <v-col cols="12" md="6">
                <v-card variant="outlined" class="pa-4">
                  <h3 class="text-h6 mb-2">User Information</h3>
                  <p><strong>Name:</strong> {{ authStore.user?.name }}</p>
                  <p><strong>Username:</strong> {{ authStore.user?.username }}</p>
                  <p><strong>Email:</strong> {{ authStore.user?.email }}</p>
                  <p><strong>Phone:</strong> {{ authStore.user?.phone_number }}</p>
                  <p><strong>Role:</strong> 
                    <v-chip 
                      :color="authStore.isAdmin ? 'error' : 'success'"
                      size="small"
                    >
                      {{ authStore.user?.role }}
                    </v-chip>
                  </p>
                </v-card>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-card variant="outlined" class="pa-4">
                  <h3 class="text-h6 mb-2">Quick Actions</h3>
                  <v-btn
                    to="/profile"
                    color="primary"
                    block
                    class="mb-2"
                    prepend-icon="mdi-account-edit"
                  >
                    Edit Profile
                  </v-btn>
                  
                  <v-btn
                    v-if="authStore.isAdmin"
                    to="/admin"
                    color="secondary"
                    block
                    prepend-icon="mdi-view-dashboard"
                  >
                    Admin Panel
                  </v-btn>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
</script>