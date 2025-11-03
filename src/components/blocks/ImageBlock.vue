<template>
  <section class="image-block">
    <div class="image-block__container">
      <div v-if="block.image" class="image-block__wrapper">
        <img
          :src="block.image.url"
          :alt="block.caption || block.image.alt || ''"
          class="image-block__image"
        />
        <p v-if="block.caption" class="image-block__caption">{{ block.caption }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  block: {
    blockType: string
    image?: {
      url: string
      alt?: string
    }
    caption?: string
  }
}

defineProps<Props>()
</script>

<style lang="scss" scoped>
.image-block {
  padding: 2rem 0;
}

.image-block__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.image-block__wrapper {
  text-align: center;
}

.image-block__image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.image-block__caption {
  margin-top: 1rem;
  font-style: italic;
  color: #666;
  font-size: 0.9rem;
}
</style>

