import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Articles from '@/views/Articles.vue'
import ArticleDetail from '@/views/ArticleDetail.vue'
import About from '@/views/About.vue'
import Page from '@/views/Page.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/articles',
      name: 'articles',
      component: Articles,
    },
    {
      path: '/article/:slug',
      name: 'article-detail',
      component: ArticleDetail,
    },
    {
      path: '/about',
      name: 'about',
      component: About,
    },
    {
      path: '/:slug',
      name: 'page',
      component: Page,
    },
  ],
})

export default router

