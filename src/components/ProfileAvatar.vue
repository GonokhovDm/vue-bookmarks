<script setup lang="ts">
import { onMounted } from 'vue';
import { useProfileStore } from '@/stores/profile.store';

const store = useProfileStore();

onMounted (() => {
  store.fetchProfile()
})
</script>

<template>
  <img src="../assets/images/avatar.png" alt="avatap">
  <div class="greetings">Привет, <span>{{ store.profile?.name }}!</span></div>
</template>

<style lang="scss" scoped>
.greetings {
  margin-top: 24px;
  font-size: 18px;
  letter-spacing: 0.02em;

  span {
    font-weight: 700;
  }
}
</style>