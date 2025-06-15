import { createApp } from 'vue';
import './assets/style.css';
import App from './App.vue';
import { createPinia } from 'pinia';
import router from './router/index';
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faClose, faStar, faCircleInfo, faCircleCheck, faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { faCopy } from '@fortawesome/free-regular-svg-icons'

library.add(faClose, faCopy, faStar, faCircleInfo, faCircleCheck, faCircleXmark)


createApp(App)
    .use(createPinia())
    .use(router)
    .component('font-awesome-icon', FontAwesomeIcon)
    .mount('#app')
