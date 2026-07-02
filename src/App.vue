<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import Navbar from '@/components/layout/Navbar.vue'
// import LoadingOverlay from '@/components/ui/LoadingOverlay.vue'
// import PullCord from '@/components/ui/PullCord.vue'
// import MagnifyingGlass from '@/components/ui/MagnifyingGlass.vue'
import { useReveal } from '@/composables/useReveal'
import { useTheme } from '@/composables/useTheme'

// const { isRevealed } = useReveal()
const { init } = useTheme()

onMounted(() => init())
</script>

<template>
  <div class="grain-overlay">
    <!-- <LoadingOverlay v-if="!isRevealed" /> -->
    <!-- <PullCord /> -->
    <!-- <MagnifyingGlass /> -->
    <Navbar />
    <RouterView />
  </div>
</template>
