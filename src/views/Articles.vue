<template>
  <div class="articles">
    <div class="articles__container">
      <h1 class="articles__title">Nos Articles</h1>
      
      <div class="articles__filters">
        <button
          v-for="category in categories"
          :key="category.value"
          @click="selectedCategory = category.value"
          :class="['articles__filter', { 'articles__filter--active': selectedCategory === category.value }]"
        >
          {{ category.label }}
        </button>
        <button
          @click="selectedCategory = ''"
          :class="['articles__filter', { 'articles__filter--active': selectedCategory === '' }]"
        >
          Tous
        </button>
      </div>

      <div v-if="loading" class="articles__loading">Chargement...</div>
      <div v-else-if="error" class="articles__error">{{ error }}</div>
      <div v-else class="articles__grid">
        <article
          v-for="article in articles"
          :key="article.id"
          class="articles__item article-card"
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
              <span v-if="article.category" class="article-card__category">
                {{ getCategoryLabel(article.category) }}
              </span>
              <h2 class="article-card__title">{{ article.title }}</h2>
              <p v-if="article.excerpt" class="article-card__excerpt">{{ article.excerpt }}</p>
              <div v-if="article.price" class="article-card__price">
                {{ formatPrice(article.price) }}
              </div>
            </div>
          </router-link>
        </article>
      </div>

      <div v-if="!loading && articles.length === 0" class="articles__empty">
        Aucun article trouvé.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { articleService, type Article } from '@/services/api'

const articles = ref<Article[]>([])
const loading = ref(true)
const error = ref<string | null>(null)
const selectedCategory = ref('')

const categories = [
  { label: 'Mobilier', value: 'furniture' },
  { label: 'Art', value: 'art' },
  { label: 'Objets Décoratifs', value: 'decorative' },
  { label: 'Luminaire', value: 'lighting' },
  { label: 'Textiles', value: 'textiles' },
  { label: 'Autre', value: 'other' },
]

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

const getCategoryLabel = (value: string) => {
  const category = categories.find(cat => cat.value === value)
  return category?.label || value
}

const loadArticles = async () => {
  loading.value = true
  error.value = null
  try {
    if (selectedCategory.value) {
      const response = await articleService.getByCategory(selectedCategory.value)
      articles.value = response.docs
    } else {
      const response = await articleService.getAll()
      articles.value = response.docs
    }
  } catch (err) {
    error.value = 'Erreur lors du chargement des articles'
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadArticles()
})

watch(selectedCategory, () => {
  loadArticles()
})
</script>

<style lang="scss" scoped>
.articles {
  // BEM: Block - articles
}
</style>

