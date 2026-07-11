<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { projects } from '../data/projects'
import ProjectsCarousel3D from '../components/ui/ProjectsCarousel3D.vue'

const router = useRouter()
const pageRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!pageRef.value) return
  gsap.fromTo(
    pageRef.value.querySelectorAll('.projects3d-reveal'),
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.1 },
  )
})
</script>

<template>
  <div ref="pageRef" class="min-h-screen bg-[#FAFAF8] pt-24 pb-24">
    <div class="max-w-4xl mx-auto px-6">
      <!-- Header -->
      <div class="projects3d-reveal flex items-center gap-4 mb-4">
        <button
          class="text-[#6B7280] text-xs hover:text-[#2563EB] transition-colors flex items-center gap-1.5"
          data-hover
          @click="router.push('/')"
        >
          <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z" />
          </svg>
          Back home
        </button>
        <span class="h-px flex-1 max-w-[40px] bg-[#E8E4DC]" />
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Projects · 3D</span>
      </div>

      <h1 class="projects3d-reveal text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-3">Spin through the work</h1>
      <p class="projects3d-reveal text-[#6B7280] max-w-lg mb-14">
        A vertical 3D carousel of everything I've built — scroll, drag, or use the arrow keys to rotate the stack.
        Click the front card to open it.
      </p>

      <div class="projects3d-reveal">
        <ProjectsCarousel3D :projects="projects" />
      </div>
    </div>
  </div>
</template>
