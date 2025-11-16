<script setup lang="ts">
  import SidebarMenu from '../components/SidebarLayout.vue';
</script>

<style scoped>
  .main-container {
    margin-left: 265px; /* same as Sidebar */
    padding: 24px;
    min-height: 100vh;

  }
</style>

<template>
  <div data-theme="light">
    <SidebarMenu />
    <main class="main-container">
      <slot />
    </main>
  </div>
</template>
