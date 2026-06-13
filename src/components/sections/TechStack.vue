<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animate, stagger } from 'animejs'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const skillsRef = ref<HTMLElement | null>(null)

type Category = 'Frontend' | 'Mobile' | 'Backend' | 'Database' | 'Tools'
const activeCategory = ref<Category | 'All'>('All')

const techs: { name: string; icon: string; category: Category; level: number }[] = [
  // Frontend
  { name: 'HTML', icon: '🌐', category: 'Frontend', level: 95 },
  { name: 'CSS', icon: '🎨', category: 'Frontend', level: 92 },
  { name: 'JavaScript', icon: '🟨', category: 'Frontend', level: 90 },
  { name: 'Vue.js', icon: '💚', category: 'Frontend', level: 90 },
  { name: 'React', icon: '⚛️', category: 'Frontend', level: 78 },
  { name: 'Next.js', icon: '▲', category: 'Frontend', level: 72 },
  { name: 'Svelte', icon: '🔥', category: 'Frontend', level: 60 },
  // Mobile
  { name: 'Flutter', icon: '💙', category: 'Mobile', level: 80 },
  { name: 'Dart', icon: '🎯', category: 'Mobile', level: 80 },
  // Backend
  { name: 'Python', icon: '🐍', category: 'Backend', level: 82 },
  { name: 'Elysia', icon: '🦊', category: 'Backend', level: 75 },
  { name: 'C', icon: '🔵', category: 'Backend', level: 65 },
  { name: 'C++', icon: '🔷', category: 'Backend', level: 62 },
  { name: 'C#', icon: '🎵', category: 'Backend', level: 65 },
  { name: '.NET', icon: '💜', category: 'Backend', level: 60 },
  // Database
  { name: 'SQL', icon: '🗄️', category: 'Database', level: 80 },
  { name: 'SQLite', icon: '🪶', category: 'Database', level: 78 },
  { name: 'PostgreSQL', icon: '🐘', category: 'Database', level: 75 },
  { name: 'Firebase', icon: '🔶', category: 'Database', level: 72 },
  // Tools
  { name: 'Git', icon: '🌿', category: 'Tools', level: 90 },
  { name: 'Linux', icon: '🐧', category: 'Tools', level: 72 },
  { name: 'Docker', icon: '🐳', category: 'Tools', level: 65 },
  { name: 'Figma', icon: '🎭', category: 'Tools', level: 75 },
  { name: 'Canva', icon: '🖌️', category: 'Tools', level: 80 },
  { name: 'Word', icon: '📝', category: 'Tools', level: 85 },

  { name: 'Hammer', icon: '🔨', category: 'Tools', level: 85 },
  { name: '3D Printer', icon: '🖨️', category: 'Tools', level: 85 },
  { name: 'Printer', icon: '🖶', category: 'Tools', level: 85 },
]

const categories = ['All', 'Frontend', 'Mobile', 'Backend', 'Database', 'Tools'] as const

const filteredTechs = () =>
  activeCategory.value === 'All'
    ? techs
    : techs.filter(t => t.category === activeCategory.value)

function animateSkills() {
  if (!skillsRef.value) return
  const cards = skillsRef.value.querySelectorAll('.skill-card')
  animate(Array.from(cards), {
    opacity: [0, 1],
    translateY: [20, 0],
    scale: [0.9, 1],
    delay: stagger(60),
    duration: 500,
    ease: 'outBack',
  })
}

onMounted(() => {
  if (!sectionRef.value) return

  gsap.fromTo(
    sectionRef.value.querySelectorAll('.reveal-up'),
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 75%' },
    }
  )

  ScrollTrigger.create({
    trigger: skillsRef.value,
    start: 'top 80%',
    onEnter: () => animateSkills(),
  })
})

function switchCategory(cat: typeof activeCategory.value) {
  activeCategory.value = cat
  setTimeout(animateSkills, 10)
}
</script>

<template>
  <section id="skills" ref="sectionRef" class="py-16 md:py-28 bg-white">
    <div class="max-w-6xl mx-auto px-4 md:px-6">
      <!-- Label -->
      <div class="reveal-up flex items-center gap-4 mb-4">
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Tech Stack</span>
        <span class="h-px w-16 bg-[#E8E4DC]" />
      </div>

      <h2 class="reveal-up text-3xl md:text-5xl font-bold text-[#1C1C1E] mb-4">
        Tools I work with
      </h2>

      <!-- Category filters — horizontal scroll on mobile -->
      <div class="reveal-up mb-8 -mx-4 px-4 md:mx-0 md:px-0">
        <div class="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:flex-wrap">
          <button v-for="cat in categories" :key="cat" data-hover
            class="flex-shrink-0 px-4 py-1.5 text-sm font-medium rounded-full border transition-all duration-200"
            :class="activeCategory === cat
              ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
              : 'bg-transparent text-[#6B7280] border-[#E8E4DC] hover:border-[#2563EB] hover:text-[#2563EB]'"
            @click="switchCategory(cat)">
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Skills grid -->
      <div ref="skillsRef" class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 md:gap-3">
        <div v-for="tech in filteredTechs()" :key="tech.name"
          class="skill-card group relative bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl p-3 md:p-4 flex flex-col items-center gap-1.5 md:gap-2 cursor-default hover:border-[#2563EB] hover:shadow-lg hover:shadow-[#2563EB]/5 transition-all duration-300 hover:-translate-y-1"
          data-hover>
          <span class="text-xl md:text-2xl">{{ tech.icon }}</span>
          <span class="text-[10px] md:text-xs font-medium text-[#1C1C1E] text-center leading-tight">{{ tech.name }}</span>

          <!-- Level bar -->
          <div class="w-full h-0.5 bg-[#E8E4DC] rounded-full overflow-hidden mt-0.5">
            <div
              class="h-full bg-gradient-to-r from-[#2563EB] to-[#93C5FD] rounded-full transition-all duration-700 group-hover:opacity-100 opacity-60"
              :style="{ width: `${tech.level}%` }" />
          </div>

          <!-- Category badge — hidden on mobile to save space -->
          <span
            class="hidden md:block absolute top-2 right-2 text-[9px] font-medium px-1.5 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            :class="{
              'bg-blue-50 text-blue-500': tech.category === 'Frontend',
              'bg-cyan-50 text-cyan-600': tech.category === 'Mobile',
              'bg-green-50 text-green-600': tech.category === 'Backend',
              'bg-amber-50 text-amber-600': tech.category === 'Database',
              'bg-purple-50 text-purple-500': tech.category === 'Tools',
            }">
            {{ tech.category }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
