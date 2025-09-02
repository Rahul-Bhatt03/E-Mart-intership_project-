<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12">
        <v-card class="pa-6" elevation="2">
          <v-card-title class="text-h4 text-center mb-4">
            <v-icon size="large" class="me-2" color="error">mdi-view-dashboard</v-icon>
            Admin Dashboard
          </v-card-title>
          
          <v-card-text>
            <v-alert
              type="info"
              variant="tonal"
              class="mb-4"
            >
              <v-alert-title>Admin Access</v-alert-title>
              You have administrator privileges. Welcome to the admin panel!
            </v-alert>

            <v-row>
              <v-col cols="12" md="4">
                <v-card variant="outlined" class="pa-4 text-center">
                  <v-icon size="48" color="primary" class="mb-2">mdi-account-group</v-icon>
                  <h3 class="text-h6">User Management</h3>
                  <p class="text-body-2">Manage user accounts and permissions</p>
                  <v-btn color="primary" variant="outlined" class="mt-2">
                    Manage Users
                  </v-btn>
                </v-card>
              </v-col>

              <v-col cols="12" md="4">
                <v-card variant="outlined" class="pa-4 text-center">
                  <v-icon size="48" color="success" class="mb-2">mdi-chart-line</v-icon>
                  <h3 class="text-h6">Analytics</h3>
                  <p class="text-body-2">View system analytics and reports</p>
                  <v-btn color="success" variant="outlined" class="mt-2">
                    View Reports
                  </v-btn>
                </v-card>
              </v-col>

              <v-col cols="12" md="4">
                <v-card variant="outlined" class="pa-4 text-center">
                  <v-icon size="48" color="warning" class="mb-2">mdi-cog</v-icon>
                  <h3 class="text-h6">Settings</h3>
                  <p class="text-body-2">Configure system settings</p>
                  <v-btn color="warning" variant="outlined" class="mt-2">
                    Settings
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
