import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import Quota from '../pages/Quota.vue';
import Iccid from '../pages/Iccid.vue';
import Layout from '../components/Layout.vue';
import NotFound from '../pages/NotFound.vue';

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: '/', component: Home },
      { path: '/quota/:iccid', component: Quota },
      { path: '/iccid', component: Iccid }
    ]
  },
  { path: '/not-found', component: NotFound },
  { path: '/:pathMatch(.*)*', component: NotFound }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;