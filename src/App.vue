<script setup>
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <div class="aguayo" aria-hidden="true"></div>
    <main class="main">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
