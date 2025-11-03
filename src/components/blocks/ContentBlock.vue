<template>
  <section class="content-block">
    <div class="content-block__container">
      <RichText :content="block.content" />
    </div>
  </section>
</template>

<script setup lang="ts">
import RichText from '@/components/RichText.vue'

interface Props {
  block: {
    blockType: string
    content: any
  }
}

defineProps<Props>()
</script>

<style lang="scss" scoped>
.content-block {
  padding: 2rem 0;
}

.content-block__container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
</style>

