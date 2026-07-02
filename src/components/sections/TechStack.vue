<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animate, stagger } from 'animejs'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const skillsRef = ref<HTMLElement | null>(null)
const loadedIcons = ref<Record<string, boolean>>({})
const erroredIcons = ref<Record<string, boolean>>({})

type Category = 'Frontend' | 'Mobile' | 'Backend' | 'Database' | 'Tools'
const activeCategory = ref<Category | 'All'>('All')

const techs: { name: string; icon: string; category: Category; level: number; badges?: string[] }[] = [
  // Frontend
  { name: 'HTML', icon: '/img/html.svg', category: 'Frontend', level: 95, badges: ['Favorite'] },
  { name: 'CSS', icon: '/img/css.svg', category: 'Frontend', level: 92 },
  { name: 'JavaScript', icon: '/img/javascript.svg', category: 'Frontend', level: 90 },
  { name: 'PHP', icon: '/img/php.svg', category: 'Frontend', level: 92 },
  { name: 'Vue.js', icon: '/img/vuejs.svg', category: 'Frontend', level: 90 },
  { name: 'React', icon: '/img/react.svg', category: 'Frontend', level: 78 },
  { name: 'Next.js', icon: '/img/nextjs.svg', category: 'Frontend', level: 72, badges: ['Favorite'] },
  { name: 'Svelte', icon: '/img/svelte.svg', category: 'Frontend', level: 60 },
  { name: 'TypeScript', icon: '/img/typescript.svg', category: 'Frontend', level: 75 },
  // Mobile
  { name: 'Flutter', icon: '/img/flutter.svg', category: 'Mobile', level: 80 },
  { name: 'Dart', icon: '/img/dart.svg', category: 'Mobile', level: 80 },
  // Backend
  { name: 'Python', icon: '/img/python.svg', category: 'Backend', level: 82, badges: ['Favorite'] },
  { name: 'Elysia', icon: '/img/elysiajs.svg', category: 'Backend', level: 75 },
  { name: 'C', icon: '/img/c.svg', category: 'Backend', level: 65 },
  { name: 'C++', icon: '/img/cpp.svg', category: 'Backend', level: 62 },
  { name: 'C#', icon: '/img/csharp.svg', category: 'Backend', level: 65 },
  { name: '.NET', icon: '/img/dotnet.svg', category: 'Backend', level: 60 },
  // Database
  { name: 'SQL', icon: '/img/sql.svg', category: 'Database', level: 80 },
  { name: 'SQLite', icon: '/img/sqlite.svg', category: 'Database', level: 78 },
  { name: 'PostgreSQL', icon: '/img/postgresql.svg', category: 'Database', level: 75, badges: ['Favorite'] },
  { name: 'Firebase', icon: '/img/firebase.svg', category: 'Database', level: 72 },
  // Tools
  { name: 'Git', icon: '/img/git.svg', category: 'Tools', level: 90, badges: ['Favorite'] },
  { name: 'Linux', icon: '/img/linux.svg', category: 'Tools', level: 72 },
  { name: 'Docker', icon: '/img/docker.svg', category: 'Tools', level: 65 },
  { name: 'Xampp', icon: '/img/xampp.svg', category: 'Tools', level: 65 },
  { name: 'Jasper', icon: '/img/jasper.svg', category: 'Tools', level: 65 },
  { name: 'Figma', icon: '/img/figma.svg', category: 'Tools', level: 75 },
  { name: 'Canva', icon: '/img/canva.svg', category: 'Tools', level: 80 },
  { name: 'Word', icon: '/img/word.svg', category: 'Tools', level: 85 },
  { name: 'Hammer', icon: '/img/hammer.svg', category: 'Tools', level: 85 },
  { name: '3D Printer', icon: '/img/3dprinter.svg', category: 'Tools', level: 85 },
  { name: 'Printer', icon: '/img/printer.svg', category: 'Tools', level: 85 },
  { name: 'Render', icon: '/img/render.svg', category: 'Tools', level: 70 },
  { name: 'Cloudflare', icon: '/img/cloudflare.svg', category: 'Tools', level: 68 },
  { name: 'Photoshop', icon: '/img/photoshop.svg', category: 'Tools', level: 72 },
  { name: 'Postman', icon: '/img/postman.svg', category: 'Tools', level: 80 },
  { name: 'VS Code', icon: '/img/vscode.svg', category: 'Tools', level: 90 },
  { name: 'Visual Studio', icon: '/img/visual-studio.svg', category: 'Tools', level: 80 },
  { name: 'GitHub', icon: '/img/github.svg', category: 'Tools', level: 88 },
  { name: 'Google Analytics', icon: '/img/google-analytics.svg', category: 'Tools', level: 70 },
]

const categories = ['All', 'Frontend', 'Mobile', 'Backend', 'Database', 'Tools'] as const

const categoryMeta: Record<typeof categories[number], { icon: string }> = {
  All:      { icon: '✦' },
  Frontend: { icon: '🎨' },
  Mobile:   { icon: '📱' },
  Backend:  { icon: '⚙️' },
  Database: { icon: '🗄️' },
  Tools:    { icon: '🔧' },
}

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

function onIconLoad(name: string) {
  loadedIcons.value[name] = true
}

function onIconError(name: string) {
  erroredIcons.value[name] = true
}

function iconInitials(name: string) {
  return name.replace(/[^a-zA-Z0-9+#]/g, ' ').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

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
      <div class="reveal-up mb-8 relative">
        <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide md:flex-wrap -mx-4 px-4 md:mx-0 md:px-0">
          <button v-for="cat in categories" :key="cat" data-hover
            class="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border transition-all duration-200"
            :class="activeCategory === cat
              ? 'bg-[#1C1C1E] text-white border-[#1C1C1E] shadow-sm'
              : 'bg-white text-[#6B7280] border-[#E8E4DC] hover:border-[#2563EB] hover:text-[#2563EB]'"
            @click="switchCategory(cat)">
            <span class="text-base leading-none">{{ categoryMeta[cat].icon }}</span>
            {{ cat }}
          </button>
        </div>
        <!-- Right fade — hints at horizontal scroll on mobile -->
        <div class="absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden" />
      </div>

      <!-- Skills grid -->
      <div ref="skillsRef" class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 md:gap-3">
        <div v-for="tech in filteredTechs()" :key="tech.name"
          class="skill-card group relative bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl p-3 md:p-4 flex flex-col items-center gap-1.5 md:gap-2 cursor-default hover:border-[#2563EB] hover:shadow-lg hover:shadow-[#2563EB]/5 transition-all duration-300 hover:-translate-y-1"
          data-hover>
          <!-- Favorite / custom badges — always visible, top-left -->
          <span v-for="badge in (tech.badges ?? [])" :key="badge"
            class="absolute top-1.5 left-1.5 text-[10px] font-semibold text-[#C9A227] bg-[#C9A227]/10 border border-[#C9A227]/30 px-1.5 py-0.5 rounded-full leading-none">
            ★ {{ badge }}
          </span>

          <div class="relative w-7 h-7 md:w-8 md:h-8 flex items-center justify-center">
            <!-- skeleton -->
            <div v-if="!loadedIcons[tech.name] && !erroredIcons[tech.name]"
              class="absolute inset-0 rounded bg-[#E8E4DC] animate-pulse" />
            <!-- fallback initials when image fails -->
            <span v-if="erroredIcons[tech.name]"
              class="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded bg-[#E8E4DC] text-[#6B7280] text-[9px] md:text-[10px] font-bold leading-none select-none">
              {{ iconInitials(tech.name) }}
            </span>
            <!-- actual icon -->
            <img
              v-if="!erroredIcons[tech.name]"
              :src="tech.icon"
              :alt="tech.name"
              loading="lazy"
              class="w-7 h-7 md:w-8 md:h-8 object-contain transition-opacity duration-300"
              :class="loadedIcons[tech.name] ? 'opacity-100' : 'opacity-0'"
              @load="onIconLoad(tech.name)"
              @error="onIconError(tech.name)"
            />
          </div>
          <span class="text-[10px] md:text-xs font-medium text-[#1C1C1E] text-center leading-tight">{{ tech.name }}</span>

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
