<template>
  <div class="rich-text">
    <template v-if="typeof content === 'string'">
      <p class="rich-text__paragraph">{{ content }}</p>
    </template>
    <template v-else-if="Array.isArray(content)">
      <template v-for="(node, index) in content" :key="index">
        <component :is="getTag(node)" :class="getClass(node)">
          <template v-if="node.children">
            <template v-for="(child, childIndex) in node.children" :key="childIndex">
              <component :is="getTag(child)" :class="getClass(child)" v-bind="getAttrs(child)">
                <template v-if="child.children">
                  <span v-for="(textNode, textIndex) in child.children" :key="textIndex">
                    <strong v-if="textNode.bold">{{ textNode.text }}</strong>
                    <em v-else-if="textNode.italic">{{ textNode.text }}</em>
                    <u v-else-if="textNode.underline">{{ textNode.text }}</u>
                    <span v-else>{{ textNode.text }}</span>
                  </span>
                </template>
                <template v-else-if="child.text">
                  {{ child.text }}
                </template>
              </component>
            </template>
          </template>
          <template v-else-if="node.text">
            <strong v-if="node.bold">{{ node.text }}</strong>
            <em v-else-if="node.italic">{{ node.text }}</em>
            <u v-else-if="node.underline">{{ node.text }}</u>
            <span v-else>{{ node.text }}</span>
          </template>
        </component>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  content: any
}

const props = defineProps<Props>()

function getTag(node: any): string {
  if (!node || typeof node !== 'object') return 'div'
  
  switch (node.type) {
    case 'h1':
      return 'h1'
    case 'h2':
      return 'h2'
    case 'h3':
      return 'h3'
    case 'h4':
      return 'h4'
    case 'h5':
      return 'h5'
    case 'h6':
      return 'h6'
    case 'paragraph':
      return 'p'
    case 'ul':
      return 'ul'
    case 'ol':
      return 'ol'
    case 'li':
      return 'li'
    case 'link':
      return 'a'
    default:
      return 'div'
  }
}

function getClass(node: any): string {
  if (!node || typeof node !== 'object') return ''
  
  const classes: string[] = []
  
  switch (node.type) {
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
      classes.push('rich-text__heading', `rich-text__heading--${node.type}`)
      break
    case 'paragraph':
      classes.push('rich-text__paragraph')
      break
    case 'ul':
    case 'ol':
      classes.push('rich-text__list', `rich-text__list--${node.type === 'ul' ? 'unordered' : 'ordered'}`)
      break
    case 'li':
      classes.push('rich-text__list-item')
      break
    case 'link':
      classes.push('rich-text__link')
      break
  }
  
  return classes.join(' ')
}

function getAttrs(node: any): Record<string, any> {
  if (!node || typeof node !== 'object') return {}
  
  if (node.type === 'link') {
    return {
      href: node.url || node.linkType === 'custom' ? node.url : '#',
      target: node.newTab ? '_blank' : undefined,
      rel: node.newTab ? 'noopener noreferrer' : undefined,
    }
  }
  
  return {}
}
</script>

<style lang="scss" scoped>
.rich-text {
  // BEM: Block - rich-text
}

:deep(.rich-text__heading) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-family: var(--font-family-primary, 'Georgia', serif);
  font-weight: 700;
  line-height: 1.2;

  &:first-child {
    margin-top: 0;
  }
}

:deep(.rich-text__heading--h1) {
  font-size: 2.5rem;
}

:deep(.rich-text__heading--h2) {
  font-size: 2rem;
}

:deep(.rich-text__heading--h3) {
  font-size: 1.5rem;
}

:deep(.rich-text__paragraph) {
  margin-bottom: 1.5rem;
  line-height: 1.75;
}

:deep(.rich-text__list) {
  margin-left: 2rem;
  margin-bottom: 1.5rem;
}

:deep(.rich-text__list-item) {
  margin-bottom: 0.5rem;
}

:deep(.rich-text__link) {
  color: var(--color-primary, #8B4513);
  text-decoration: underline;

  &:hover {
    color: var(--color-primary-dark, #654321);
  }
}
</style>
