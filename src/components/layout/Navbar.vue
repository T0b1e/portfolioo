<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
const { isDark, toggle: toggleTheme } = useTheme()

const navLinks = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: '3D Projects', href: '/projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
  { label: 'Blog (1 Recent Blog Written)', href: '/blog' },
]

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function navigate(href: string) {
  menuOpen.value = false
  if (href.startsWith('#')) {
    if (route.path !== '/') {
      router.push('/' + href)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  } else {
    router.push(href)
  }
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="scrolled
      ? 'bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#E8E4DC] py-3'
      : 'bg-transparent py-6'"
  >
    <div class="max-w-6xl mx-auto px-6 flex items-center justify-between">
      <!-- Logo -->
      <a
        href="#"
        class="font-thai font-semibold text-lg tracking-tight transition-colors duration-300"
        :class="scrolled ? 'hover:text-[#2563EB]' : 'hover:text-white/70'"
        @click.prevent="navigate('/')"
      >
        <span :class="scrolled ? 'text-gradient-blue' : 'text-white'" class="font-bold">Narongkorn Kitrungrot</span>
      </a>

      <!-- Desktop links -->
      <ul class="hidden md:flex items-center gap-8">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="link-underline text-sm font-medium transition-colors duration-300 tracking-wide"
            :class="scrolled ? 'text-[#6B7280] hover:text-[#1C1C1E]' : 'text-white/70 hover:text-white'"
            @click.prevent="navigate(link.href)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Theme toggle -->
      <button
        data-hover
        aria-label="Toggle dark mode"
        class="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300"
        :class="scrolled
          ? 'border border-[#E8E4DC] text-[#6B7280] hover:border-[#2563EB] hover:text-[#2563EB]'
          : 'border border-white/30 text-white/70 hover:border-white hover:text-white'"
        @click="toggleTheme"
      >
        <!-- Sun (shown in dark mode) -->
        <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
        </svg>
        <!-- Moon (shown in light mode) -->
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      </button>
      
      <!-- Mobile burger -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-1"
        @click="menuOpen = !menuOpen"
        aria-label="Toggle menu"
      >
        <span
          class="block w-6 h-0.5 transition-all duration-300"
          :class="[scrolled ? 'bg-[#1C1C1E]' : 'bg-white', menuOpen ? 'rotate-45 translate-y-2' : '']"
        />
        <span
          class="block w-6 h-0.5 transition-all duration-300"
          :class="[scrolled ? 'bg-[#1C1C1E]' : 'bg-white', menuOpen ? 'opacity-0' : '']"
        />
        <span
          class="block w-6 h-0.5 transition-all duration-300"
          :class="[scrolled ? 'bg-[#1C1C1E]' : 'bg-white', menuOpen ? '-rotate-45 -translate-y-2' : '']"
        />
      </button>
    </div>

    <!-- Mobile menu -->
    <div
      class="md:hidden overflow-hidden transition-all duration-500"
      :class="menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'"
    >
      <ul class="px-6 pb-6 pt-2 flex flex-col gap-4 bg-[#FAFAF8]/95 backdrop-blur-md">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="block text-base font-medium text-[#1C1C1E] hover:text-[#2563EB] transition-colors"
            @click.prevent="navigate(link.href)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>
