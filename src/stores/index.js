// stores/index.js
import { createPinia } from 'pinia'
import { useAuthStore } from './auth'

// Create the Pinia instance
const pinia = createPinia()

// Re-export all stores for easy importing
export {useAuthStore} from './auth'

export default pinia
