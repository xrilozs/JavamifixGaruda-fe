import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/style.css'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faClose, faStar, faCircleInfo, faCircleCheck, faCircleXmark, faSearch, faMap, faMapLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faCopy } from '@fortawesome/free-regular-svg-icons'
import VueSweetalert2 from 'vue-sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

// Log environment information
console.log(`🚀 Starting ${import.meta.env.VITE_APP_TITLE || 'Javamifi x Garuda'}`);
console.log(`📱 Environment: ${import.meta.env.VITE_NODE_ENV || 'local'}`);
console.log(`🔗 API Base URL: ${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}`);
console.log(`🐛 Debug Mode: ${import.meta.env.VITE_DEBUG_MODE || 'true'}`);
console.log(`📦 Version: ${import.meta.env.VITE_APP_VERSION || '1.0.0'}`);

library.add(faClose, faCopy, faStar, faCircleInfo, faCircleCheck, faCircleXmark, faSearch, faMap, faMapLocationDot)

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueSweetalert2)
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')
