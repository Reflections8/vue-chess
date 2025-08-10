import '@/app/styles/App.css' // Assuming you have a global CSS file
import { createApp } from 'vue'
import App from '@/app/App.vue'
import { router } from '@/app/providers/router'

const app = createApp(App)
app.use(router)
app.mount('#app')
