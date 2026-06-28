import type { RouteRecordRaw } from 'vue-router';
import ProfilePage from '../modules/landing/pages/ProfilePage.vue';

export const authRoutes: RouteRecordRaw = {
  path: '/auth',
  redirect: 'login',
  component: () => import('@/modules/auth/layouts/AuthLayout.vue'),
  children: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/modules/auth/pages/LoginPage.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/modules/auth/pages/RegisterPage.vue'),
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfilePage,
      meta: { requiresAuth: true }
    }
  ],
};
