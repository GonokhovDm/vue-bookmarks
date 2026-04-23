<script setup lang="ts">
import { onMounted } from 'vue';
import ProfileAvatar from './components/ProfileAvatar.vue';
import CategoriesList from './components/CategoriesList.vue';

</script>

<template>
  <main>
    <nav class="asside">
      <ProfileAvatar />
      <CategoriesList />
    </nav>
    <section class="main">content</section>
  </main>
</template>

<style scoped lang="scss">
main {
  margin: 0 auto;
  padding-top: 140px;
  width: 100%;
  max-width: 1450px;
  display: flex;
  justify-content: space-between;
}
</style>
