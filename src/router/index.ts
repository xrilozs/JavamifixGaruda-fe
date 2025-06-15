import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import Quota from '../pages/Quota.vue';
import Iccid from '../pages/Iccid.vue';
import Layout from '../components/Layout.vue';

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: '/', component: Home },
      { path: '/quota', component: Quota },
      { path: '/iccid', component: Iccid }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;