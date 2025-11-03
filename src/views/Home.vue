<template>
  <div class="home">
    <section class="home__hero hero">
      <div class="hero__container">
        <h1 class="hero__title">Anguste Antiquité</h1>
        <p class="hero__subtitle">Une sélection exceptionnelle d'antiquités et d'objets d'art</p>
        <router-link to="/articles" class="hero__cta button button--primary">Découvrir la collection</router-link>
      </div>
    </section>

    <section class="home__featured featured">
      <div class="featured__container">
        <h2 class="featured__title">Articles en vedette</h2>
        <div v-if="loading" class="featured__loading">Chargement...</div>
        <div v-else-if="error" class="featured__error">{{ error }}</div>
        <div v-else class="featured__grid">
          <article
            v-for="article in featuredArticles"
            :key="article.id"
            class="featured__item article-card"
          >
            <router-link :to="`/article/${article.slug}`" class="article-card__link">
              <div v-if="article.featuredImage" class="article-card__image-wrapper">
                <img
                  :src="article.featuredImage.url"
                  :alt="article.featuredImage.alt || article.title"
                  class="article-card__image"
                />
              </div>
              <div class="article-card__content">
                <h3 class="article-card__title">{{ article.title }}</h3>
                <p v-if="article.excerpt" class="article-card__excerpt">{{ article.excerpt }}</p>
                <div v-if="article.price" class="article-card__price">
                  {{ formatPrice(article.price) }}
                </div>
              </div>
            </router-link>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { articleService, type Article } from '@/services/api'

const featuredArticles = ref<Article[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

onMounted(async () => {
  try {
    const response = await articleService.getAll()
    console.log('Articles récupérés:', response)
    console.log('Nombre d\'articles:', response.docs.length)
    featuredArticles.value = response.docs.slice(0, 6)
    if (response.docs.length === 0) {
      console.warn('Aucun article publié trouvé. Vérifiez que vos articles ont le statut "Published" dans Payload.')
    }
  } catch (err: any) {
    error.value = 'Erreur lors du chargement des articles'
    console.error('Erreur détaillée:', err)
    if (err.response) {
      console.error('Status:', err.response.status)
      console.error('Data:', err.response.data)
    }
  } finally {
    loading.value = false
  }
})
</script>

<style lang="scss" scoped>
.home {
  // BEM: Block - home
}

.home__hero {
  // BEM: Element - hero section
}

.home__featured {
  // BEM: Element - featured section
}
</style>

