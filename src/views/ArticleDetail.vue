<template>
  <div class="article-detail">
    <div v-if="loading" class="article-detail__loading">Chargement...</div>
    <div v-else-if="error" class="article-detail__error">{{ error }}</div>
    <article v-else-if="article" class="article-detail__content">
      <div class="article-detail__container">
        <div class="article-detail__header">
          <span v-if="article.category" class="article-detail__category">
            {{ getCategoryLabel(article.category) }}
          </span>
          <h1 class="article-detail__title">{{ article.title }}</h1>
          <p v-if="article.excerpt" class="article-detail__excerpt">{{ article.excerpt }}</p>
          <div v-if="article.price" class="article-detail__price">
            {{ formatPrice(article.price) }}
          </div>
        </div>

        <div v-if="article.featuredImage" class="article-detail__image-wrapper">
          <img
            :src="article.featuredImage.url"
            :alt="article.featuredImage.alt || article.title"
            class="article-detail__image"
          />
        </div>

        <div class="article-detail__body">
          <RichText :content="article.content" />
        </div>
      </div>
    </article>
    <div v-else class="article-detail__not-found">
      Article non trouvé.
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { articleService, type Article } from '@/services/api'
import RichText from '@/components/RichText.vue'

const route = useRoute()
const article = ref<Article | null>(null)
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
  const slug = route.params.slug as string
  try {
    article.value = await articleService.getBySlug(slug)
    if (!article.value) {
      error.value = 'Article non trouvé'
    }
  } catch (err) {
    error.value = 'Erreur lors du chargement de l\'article'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<style lang="scss" scoped>
.article-detail {
  // BEM: Block - article-detail
}
</style>

