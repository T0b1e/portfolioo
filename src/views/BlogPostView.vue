<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { getPost, getAdjacentPosts } from '../data/posts'

const route = useRoute()
const router = useRouter()

const post = computed(() => getPost(route.params.slug as string))
const adjacent = computed(() => getAdjacentPosts(route.params.slug as string))

const readProgress = ref(0)
const articleRef = ref<HTMLElement | null>(null)

function onScroll() {
  if (!articleRef.value) return
  const rect = articleRef.value.getBoundingClientRect()
  const total = articleRef.value.offsetHeight
  const scrolled = -rect.top
  readProgress.value = Math.min(100, Math.max(0, (scrolled / (total - window.innerHeight)) * 100))
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })

  gsap.fromTo(
    '.post-header > *',
    { y: 25, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.1 },
  )
  gsap.fromTo(
    '.post-body',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.4 },
  )
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <!-- 404 state -->
  <div v-if="!post" class="min-h-screen bg-[#FAFAF8] pt-32 flex items-start justify-center px-6">
    <div class="text-center">
      <p class="text-5xl mb-4">📭</p>
      <h1 class="text-2xl font-bold text-[#1C1C1E] mb-2">Post not found</h1>
      <button class="text-[#2563EB] text-sm hover:underline" @click="router.push('/blog')">← Back to blog</button>
    </div>
  </div>

  <!-- Post -->
  <div v-else class="min-h-screen bg-[#FAFAF8]">

    <!-- Reading progress bar -->
    <div
      class="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#93C5FD] z-50 transition-all duration-75"
      :style="{ width: `${readProgress}%` }"
    />

    <div class="max-w-2xl mx-auto px-6 pt-24 pb-24">

      <!-- Back link -->
      <button
        class="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#2563EB] transition-colors mb-10"
        @click="router.push('/blog')"
      >
        <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
        </svg>
        All posts
      </button>

      <!-- Post header -->
      <header class="post-header flex flex-col gap-4 mb-12">
        <!-- Tags -->
        <div class="flex gap-2 flex-wrap">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="text-xs px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] font-medium"
          >{{ tag }}</span>
        </div>

        <!-- Title -->
        <h1 class="text-3xl md:text-4xl font-bold text-[#1C1C1E] leading-tight">
          {{ post.title }}
        </h1>
        <p v-if="post.titleThai" class="text-sm font-thai text-[#6B7280] -mt-2">{{ post.titleThai }}</p>

        <!-- Meta -->
        <div class="flex items-center gap-3 text-xs text-[#6B7280]">
          <time>{{ formatDate(post.date) }}</time>
          <span class="w-1 h-1 rounded-full bg-[#E8E4DC]" />
          <span>{{ post.readTime }} min read</span>
        </div>

        <!-- Divider -->
        <div class="h-px w-full bg-[#E8E4DC]" />
      </header>

      <!-- Post body -->
      <div ref="articleRef" class="post-body prose" v-html="post.content" />

      <!-- Divider -->
      <div class="h-px w-full bg-[#E8E4DC] my-16" />

      <!-- Prev / Next navigation -->
      <nav class="grid grid-cols-2 gap-4">
        <button
          v-if="adjacent.prev"
          class="group text-left p-4 bg-white border border-[#E8E4DC] rounded-xl hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-[#2563EB]/5 transition-all duration-300"
          @click="router.push(`/blog/${adjacent.prev.slug}`)"
        >
          <p class="text-[10px] text-[#6B7280] uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
            </svg>
            Previous
          </p>
          <p class="text-sm font-semibold text-[#1C1C1E] group-hover:text-[#2563EB] transition-colors leading-snug">
            {{ adjacent.prev.title }}
          </p>
        </button>
        <div v-else />

        <button
          v-if="adjacent.next"
          class="group text-right p-4 bg-white border border-[#E8E4DC] rounded-xl hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-[#2563EB]/5 transition-all duration-300 col-start-2"
          @click="router.push(`/blog/${adjacent.next.slug}`)"
        >
          <p class="text-[10px] text-[#6B7280] uppercase tracking-widest mb-1.5 flex items-center justify-end gap-1">
            Next
            <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
            </svg>
          </p>
          <p class="text-sm font-semibold text-[#1C1C1E] group-hover:text-[#2563EB] transition-colors leading-snug">
            {{ adjacent.next.title }}
          </p>
        </button>
      </nav>

    </div>
  </div>
</template>
