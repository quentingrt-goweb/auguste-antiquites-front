<template>
  <section class="article-list">
    <div class="article-list__container">
      <h2 v-if="block.title" class="article-list__title">{{ block.title }}</h2>
      
      <div v-if="loading" class="article-list__loading">Chargement des articles...</div>
      <div v-else-if="error" class="article-list__error">{{ error }}</div>
      <div v-else class="article-list__grid">
        <article
          v-for="article in articles"
          :key="article.id"
          class="article-list__item article-card"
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
              <h3 class="article-card__title">{{ article.title }}</h3>
              <p v-if="article.excerpt" class="article-card__excerpt">{{ article.excerpt }}</p>
              <div v-if="article.price" class="article-card__price">
                {{ formatPrice(article.price) }}
              </div>
            </div>
          </router-link>
        </article>
      </div>
      
      <div v-if="!loading && articles.length === 0" class="article-list__empty">
        Aucun article trouvé.
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { articleService, type Article } from '@/services/api'

interface Props {
  block: {
    blockType: string
    title?: string
    category?: string
    limit?: number
  }
}

const props = defineProps<Props>()

const articles = ref<Article[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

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

onMounted(async () => {
  try {
    let response
    if (props.block.category) {
      response = await articleService.getByCategory(props.block.category)
    } else {
      response = await articleService.getAll()
    }
    
    const limit = props.block.limit || 6
    articles.value = response.docs.slice(0, limit)
  } catch (err) {
    error.value = 'Erreur lors du chargement des articles'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<style lang="scss" scoped>
.article-list {
  padding: 3rem 0;
}

.article-list__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.article-list__title {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2.5rem;
}

.article-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.article-list__loading,
.article-list__error,
.article-list__empty {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.article-list__error {
  color: #d32f2f;
}
</style>

