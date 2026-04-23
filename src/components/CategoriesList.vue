<script setup lang="ts">
import { onMounted } from 'vue';
import { useCategoriesStiore } from '@/stores/categories.store';

const store = useCategoriesStiore();

onMounted (() => {
  store.fetchCategories()
})
</script>

<template>
<div class="categories">
  <ul class="categories__list">
    <li
    v-for="categorie in store.categories"
    :key="categorie.id"
    class="categories__list-item"
    >
      <a :href="`${categorie.alias}`">
        {{ categorie.name }}
      </a>
    </li>
  </ul>
</div>
</template>

<style lang="scss" scoped>
.categories {
  margin-top: 40px;

  &__list {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  &__list-item a {
    transition: all .2s ease;

    &:hover {
      font-weight: 600;
      color: var(--color-fg-hovered);
    }
  }
}
</style>