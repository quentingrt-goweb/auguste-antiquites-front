<template>
  <section class="hero-banner" :style="bannerStyle">
    <div class="hero-banner__container">
      <h2 class="hero-banner__title">{{ block.title }}</h2>
      <p v-if="block.subtitle" class="hero-banner__subtitle">{{ block.subtitle }}</p>
      <router-link
        v-if="block.ctaText && block.ctaLink"
        :to="block.ctaLink"
        class="hero-banner__cta button button--primary"
      >
        {{ block.ctaText }}
      </router-link>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  block: {
    blockType: string
    title: string
    subtitle?: string
    backgroundImage?: {
      url: string
    }
    ctaText?: string
    ctaLink?: string
  }
}

const props = defineProps<Props>()

const bannerStyle = computed(() => {
  if (props.block.backgroundImage?.url) {
    return {
      backgroundImage: `url(${props.block.backgroundImage.url})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return {}
})
</script>

<style lang="scss" scoped>
.hero-banner {
  padding: 4rem 0;
  background: linear-gradient(135deg, #8B4513 0%, #654321 100%);
  color: #fff;
  text-align: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
  }
}

.hero-banner__container {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.hero-banner__title {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #fff;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
}

.hero-banner__subtitle {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.9);
}

.hero-banner__cta {
  display: inline-block;
}
</style>

