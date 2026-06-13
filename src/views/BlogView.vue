<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { posts } from '../data/posts'

const router = useRouter()
const activeTag = ref('All')

const allTags = computed(() => {
  const tags = new Set<string>()
  posts.forEach((p) => p.tags.forEach((t) => tags.add(t)))
  return ['All', ...Array.from(tags)]
})

const filtered = computed(() =>
  activeTag.value === 'All'
    ? posts
    : posts.filter((p) => p.tags.includes(activeTag.value)),
)

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

onMounted(() => {
  gsap.fromTo(
    '.blog-reveal',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.1 },
  )
  gsap.fromTo(
    '.post-card',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out', delay: 0.3 },
  )
})
</script>

<template>
  <div class="min-h-screen bg-[#FAFAF8] pt-24 pb-24">
    <div class="max-w-4xl mx-auto px-6">

      <!-- Header -->
      <div class="blog-reveal flex items-center gap-4 mb-4">
        <button
          class="text-[#6B7280] text-xs hover:text-[#2563EB] transition-colors flex items-center gap-1.5"
          @click="router.push('/')"
        >
          <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
          </svg>
          Back home
        </button>
        <span class="h-px flex-1 max-w-[40px] bg-[#E8E4DC]" />
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Blog</span>
      </div>

      <h1 class="blog-reveal text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-3">
        Writing
      </h1>
      <p class="blog-reveal text-[#6B7280] font-thai mb-10 max-w-lg">
        สิ่งที่เรียนรู้จากการสร้าง — จากโปรเจกต์จริง งาน freelance และการทดลองต่างๆ
      </p>

      <!-- Tag filters -->
      <div class="blog-reveal flex flex-wrap gap-2 mb-10">
        <button
          v-for="tag in allTags"
          :key="tag"
          data-hover
          class="px-4 py-1.5 text-sm font-medium rounded-full border transition-all duration-200"
          :class="
            activeTag === tag
              ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
              : 'bg-transparent text-[#6B7280] border-[#E8E4DC] hover:border-[#2563EB] hover:text-[#2563EB]'
          "
          @click="activeTag = tag"
        >
          {{ tag }}
        </button>
      </div>

      <!-- Post list -->
      <div class="flex flex-col gap-5">
        <article
          v-for="post in filtered"
          :key="post.slug"
          class="post-card group relative bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-[#2563EB]/5 transition-all duration-300 cursor-pointer"
          data-hover
          @click="router.push(`/blog/${post.slug}`)"
        >
          <div class="flex flex-col md:flex-row">
            <!-- Colour band -->
            <div class="md:w-2 h-1.5 md:h-auto bg-gradient-to-b from-[#2563EB] to-[#93C5FD] flex-shrink-0 rounded-t-2xl md:rounded-t-none md:rounded-l-2xl" />

            <div class="p-6 flex-1 flex flex-col gap-3">
              <!-- Meta row -->
              <div class="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
                <time>{{ formatDate(post.date) }}</time>
                <span>·</span>
                <span>{{ post.readTime }} min read</span>
                <span class="flex-1" />
                <div class="flex gap-1.5">
                  <span
                    v-for="tag in post.tags"
                    :key="tag"
                    class="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] font-medium"
                  >{{ tag }}</span>
                </div>
              </div>

              <!-- Title + excerpt -->
              <div>
                <h2 class="text-xl font-bold text-[#1C1C1E] group-hover:text-[#2563EB] transition-colors duration-200 leading-snug mb-1.5">
                  {{ post.title }}
                </h2>
                <p v-if="post.titleThai" class="text-xs font-thai text-[#6B7280] mb-2">{{ post.titleThai }}</p>
                <p class="text-sm text-[#6B7280] leading-relaxed">{{ post.excerpt }}</p>
              </div>

              <!-- Read link -->
              <div class="flex items-center gap-1.5 text-sm font-medium text-[#2563EB] mt-1">
                Read
                <svg viewBox="0 0 16 16" class="w-3.5 h-3.5 fill-current transition-transform duration-200 group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                </svg>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty state -->
      <div v-if="filtered.length === 0" class="text-center py-20">
        <p class="text-[#6B7280] font-thai">ยังไม่มีบทความในหมวดนี้</p>
      </div>

    </div>
  </div>
</template>
