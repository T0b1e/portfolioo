<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { gsap } from 'gsap'
import { posts } from '@/data/posts'

const flameRef = ref<HTMLElement | null>(null)

// Most recent post by date
const post = computed(() => [...posts].sort((a, b) => b.date.localeCompare(a.date))[0]!)

const formattedDate = computed(() =>
  new Date(post.value.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
)

onMounted(() => {
  if (!flameRef.value) return

  // Idle flicker — rotation + subtle scale
  gsap.timeline({ repeat: -1 })
    .to(flameRef.value, { rotation: -8, scaleX: 0.88, duration: 0.25, ease: 'sine.inOut' })
    .to(flameRef.value, { rotation: 6, scaleX: 1.08, duration: 0.3, ease: 'sine.inOut' })
    .to(flameRef.value, { rotation: -4, scaleX: 0.94, duration: 0.2, ease: 'sine.inOut' })
    .to(flameRef.value, { rotation: 5, scaleX: 1.04, duration: 0.28, ease: 'sine.inOut' })
    .to(flameRef.value, { rotation: 0, scaleX: 1, duration: 0.22, ease: 'sine.inOut' })
})
</script>

<template>
  <section class="py-10 md:py-14 bg-[#FAFAF8] border-y border-[#E8E4DC]">
    <div class="max-w-6xl mx-auto px-5 sm:px-6">
      <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">

        <!-- Fire label -->
        <div class="flex items-center gap-3 flex-shrink-0">
          <span
            ref="flameRef"
            class="text-3xl inline-block"
            style="transform-origin: bottom center; filter: drop-shadow(0 0 6px rgba(251,146,60,0.55));"
          >🔥</span>
          <div>
            <p class="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#6B7280]">Latest post</p>
            <p class="text-xs font-medium text-[#1C1C1E] mt-0.5">From the blog</p>
          </div>
        </div>

        <!-- Divider — visible on sm+ -->
        <div class="hidden sm:block w-px h-12 bg-[#E8E4DC] flex-shrink-0" />

        <!-- Post content -->
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2 mb-1.5">
            <span class="text-[11px] text-[#6B7280]">{{ formattedDate }}</span>
            <span class="w-1 h-1 rounded-full bg-[#E8E4DC]" />
            <span class="text-[11px] text-[#6B7280]">{{ post.readTime }} min read</span>
            <span v-for="tag in post.tags.slice(0, 2)" :key="tag"
              class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB]">
              {{ tag }}
            </span>
          </div>
          <h3 class="font-bold text-[#1C1C1E] text-base md:text-lg leading-snug mb-1">{{ post.title }}</h3>
          <p class="text-sm text-[#6B7280] line-clamp-2 sm:line-clamp-1 max-w-xl">{{ post.excerpt }}</p>
        </div>

        <!-- CTA -->
        <RouterLink
          :to="`/blog/${post.slug}`"
          data-hover
          class="flex-shrink-0 self-start sm:self-center inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1C1E] text-white text-sm font-medium rounded-full hover:bg-[#2563EB] transition-all duration-300 hover:shadow-lg hover:shadow-[#2563EB]/20"
        >
          Read post
          <span class="text-xs opacity-70">→</span>
        </RouterLink>

      </div>
    </div>
  </section>
</template>
