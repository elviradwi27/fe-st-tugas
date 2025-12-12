const routes = [
  {
    path: '/admin',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', 
        component: () => import('pages/IndexPage.vue'),
        name: 'dashboardAdmin'
      },
      {
    path: '/genre',
    component: () => import('pages/admin/genre/IndexPage.vue'),
    name: 'genreAdmin'
      },
      {
    path: '/movie',
    component: () => import('pages/admin/movie/MoviePage.vue'),
    name: 'movieAdmin'
      },
    ]
  },
  {
    path: '/',
    component: () => import('pages/auth/LoginPage.vue'),
    name: 'LoginPage'
  },
  {
    path: '/register',
    component: () => import('pages/auth/RegisterPage.vue'),
    name: 'RegisterPage'
  },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.)',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes