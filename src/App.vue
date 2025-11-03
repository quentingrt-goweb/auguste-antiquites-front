<template>
  <div class="app">
    <header class="header">
      <div class="header__container">
        <div class="header__logo">
          <router-link to="/" class="header__logo-link">Anguste Antiquité</router-link>
        </div>
        <nav class="header__nav">
          <router-link to="/" class="header__nav-link">Accueil</router-link>
          <router-link to="/articles" class="header__nav-link">Articles</router-link>
          <router-link
            v-for="page in pages"
            :key="page.id"
            :to="`/${page.slug}`"
            class="header__nav-link"
          >
            {{ page.title }}
          </router-link>
        </nav>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
    <footer class="footer">
      <div class="footer__container">
        <p class="footer__text">&copy; 2024 Anguste Antiquité. Tous droits réservés.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { pageService, type Page } from '@/services/api'

const pages = ref<Page[]>([])

onMounted(async () => {
  try {
    const response = await pageService.getAll()
    pages.value = response.docs
  } catch (err) {
    console.error('Error loading pages:', err)
  }
})
</script>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
}
</style>

