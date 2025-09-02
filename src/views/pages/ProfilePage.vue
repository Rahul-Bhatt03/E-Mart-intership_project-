<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="pa-6" elevation="2">
          <v-card-title class="text-h4 text-center mb-4">
            <v-icon size="large" class="me-2" color="primary">mdi-account-edit</v-icon>
            User Profile
          </v-card-title>
          
          <v-card-text>
            <v-form ref="profileForm" v-model="profileValid">
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="profileData.name"
                    label="Full Name"
                    prepend-inner-icon="mdi-account"
                    variant="outlined"
                    readonly
                    class="mb-3"
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="profileData.username"
                    label="Username"
                    prepend-inner-icon="mdi-at"
                    variant="outlined"
                    readonly
                    class="mb-3"
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="profileData.email"
                    label="Email"
                    prepend-inner-icon="mdi-email"
                    variant="outlined"
                    readonly
                    class="mb-3"
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="profileData.phone_number"
                    label="Phone Number"
                    prepend-inner-icon="mdi-phone"
                    variant="outlined"
                    readonly
                    class="mb-3"
                  />
                </v-col>

                <v-col cols="12">
                  <v-chip
                    :color="authStore.isAdmin ? 'error' : 'success'"
                    size="large"
                    prepend-icon="mdi-account-cog"
                  >
                    {{ profileData.role }} Account
                  </v-chip>
                </v-col>
              </v-row>

              <v-divider class="my-6" />

              <v-row>
                <v-col cols="12">
                  <h3 class="text-h6 mb-4">Account Actions</h3>
                  <v-btn
                    color="primary"
                    prepend-icon="mdi-pencil"
                    class="me-2 mb-2"
                    @click="editMode = !editMode"
                  >
                    {{ editMode ? 'Cancel Edit' : 'Edit Profile' }}
                  </v-btn>
                  
                  <v-btn
                    color="warning"
                    prepend-icon="mdi-lock-reset"
                    class="me-2 mb-2"
                  >
                    Change Password
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()

const profileValid = ref(false)
const editMode = ref(false)
const profileForm = ref(null)

const profileData = ref({
  name: '',
  username: '',
  email: '',
  phone_number: '',
  role: ''
})

onMounted(() => {
  if (authStore.user) {
    profileData.value = { ...authStore.user }
  }
})
</script>