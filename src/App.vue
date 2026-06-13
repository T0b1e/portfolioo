<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import CustomCursor from '@/components/ui/CustomCursor.vue'
import Navbar from '@/components/layout/Navbar.vue'
import LoadingOverlay from '@/components/ui/LoadingOverlay.vue'
import PullCord from '@/components/ui/PullCord.vue'
import { useReveal } from '@/composables/useReveal'
import { useTheme } from '@/composables/useTheme'

const { isRevealed } = useReveal()
const { init } = useTheme()

onMounted(() => init())
</script>

<template>
  <div class="grain-overlay">
    <LoadingOverlay v-if="!isRevealed" />
    <PullCord />
    <CustomCursor v-if="isRevealed" />
    <Navbar />
    <RouterView />
  </div>
</template>
