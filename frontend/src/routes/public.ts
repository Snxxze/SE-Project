import type { RouteRecordRaw } from 'vue-router';

const publicRoutes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/public/HomePage.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/public/LoginPage.vue'),
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../pages/public/RegisterPage.vue'),
  },
  {
    path: '/sponsors',
    name: 'Sponsors',
    component: () => import("../pages/Sponsor/SponsorList.vue")
  },
  {
    path: '/sponsors/create',
    name: 'SponsorsCreate',
    component: () => import("../pages/Sponsor/SponsorCreate.vue")
  }
];

export default publicRoutes;