<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const gridRef = ref<HTMLElement | null>(null)
const activeFilter = ref('All')
const searchQuery = ref('')
const sortOrder = ref<'newest' | 'oldest' | 'default'>('default')
const filterHasGithub = ref(false)
const filterHasUrl = ref(false)
const showAll = ref(false)
const INITIAL_COUNT = 6

const filters = ['All', 'Full Stack', 'Mobile', 'Tool', 'Backend']

function yearToNum(year: string): number {
  if (/present/i.test(year)) return 9999
  const match = year.match(/\d{4}/)
  return match ? parseInt(match[0]) : 0
}

interface Project {
  name: string
  description: string
  tags: string[]
  category: string
  year: string
  icon: string
  image?: string
  githubUrl?: string
  liveUrl?: string
  url?: string
  featured?: boolean
  wip?: boolean
}

const categoryGradient: Record<string, string> = {
  'Full Stack': 'from-[#EFF6FF] to-[#DBEAFE]',
  Mobile: 'from-[#ECFEFF] to-[#CFFAFE]',
  Backend: 'from-[#F0FDF4] to-[#DCFCE7]',
  Tool: 'from-[#FAF5FF] to-[#EDE9FE]',
}

function cardBg(cat: string) {
  return categoryGradient[cat] ?? 'from-[#F9FAFB] to-[#F3F4F6]'
}

const projects: Project[] = [
  {
    name: 'Payment-Api',
    icon: '💰',
    description:
      'My proudest project — a personal ledger that evolved through 4 versions. Final version combines FastAPI, Firebase, and Google Apps Script to display data on Sheets in real-time. iOS Shortcut integration auto-prompts after banking apps close to eliminate human-error in cash logging.',
    tags: ['Python', 'FastAPI', 'Firebase', 'Google Apps Script', 'iOS Shortcut'],
    category: 'Backend',
    year: '2022–Present',
    githubUrl: 'https://github.com/T0b1e/Payment-Api',
    featured: true,
  },
  {
    name: 'Fakwainaijai',
    icon: '🖨️',
    description:
      'Fix for the print-shop privacy leak — uploading to Drive and logging in on a public machine, or sending via LINE and forgetting to log out. Upload your file, get a 6-digit PIN, walk in, type the PIN, download and print. No accounts, no saved sessions, nothing left behind on a stranger\'s machine.',
    tags: ['Next.js 16', 'IndexedDB', 'TypeScript', 'Tailwind'],
    category: 'Full Stack',
    year: 'Apr 2026',
    githubUrl: 'https://github.com/T0b1e/fakwainaijai',
    featured: true,
    url: "fakwainaijai.narongkorn.com"
  },
  {
    name: 'ChitChat',
    icon: '💬',
    description:
      'AirDrop-style file and message sharing over local Wi-Fi — no app logins needed. The room auto-dismisses every hour for privacy. Built so teammates can pass files between machines without touching Messenger, LINE, or Drive.',
    tags: ['HTML', 'CSS', 'JS', 'Socket.io'],
    category: 'Full Stack',
    year: 'Sep 2025',
    githubUrl: 'https://github.com/T0b1e/ChitChat',
    featured: true,
  },
  {
    name: 'Where I Parked',
    icon: '🅿️',
    description:
      'Location-based utility app that stores your parking coordinates in SQLite and navigates you back to your vehicle. Built and deployed with Flutter.',
    tags: ['Flutter', 'Dart', 'Geolocation APIs', 'SQLite'],
    category: 'Mobile',
    year: 'Jan–Feb 2024',
    githubUrl: 'https://github.com/T0b1e/where-i-parked',
    featured: true,
  },
  {
    name: 'Withub',
    icon: '🗂️',
    description:
      'Git-style version control for .docx files — add, commit, stash, and more without ever renaming a file. Kills the "final_ACTUALLY_FINAL" naming cycle. Roadmap: diff previews between versions.',
    tags: ['Python', 'Desktop App'],
    category: 'Tool',
    year: 'Apr 2026',
    githubUrl: 'https://github.com/T0b1e/withub',
    featured: true,
  },
  {
    name: 'Bill Share',
    icon: '🧾',
    description:
      'Drag-and-drop bill splitter for group meals. Drop friend icons onto dishes to assign portions, get instant per-person totals. Future plan: OCR receipt scanning + real-time multi-user access.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: 'Feb 2025',
    githubUrl: 'https://github.com/T0b1e/bill-share',
    featured: true,
    url: "bill.narongkorn.com"
  },
  {
    name: 'fak-tuan',
    icon: '🔔',
    description:
      'Bridges Google Calendar and your LINE group so nobody misses a thing. ครูลา วันนี้ใส่เสื้ออะไร ส่งงานวันไหน — everything lives in the group chat but nobody remembers it all. Connect once and the bot handles reminders automatically. No manual forwarding, no depending on someone to remember.',
    tags: ['LINE Bot API', 'Google Calendar API', 'Node.js'],
    category: 'Backend',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/fak-tuan',
    url: "fak-tuan.narongkorn.com"
  },
  {
    name: 'red-line-api',
    icon: '🚆',
    description:
      'Free, open timetable API for the SRT Red Line commuter rail at Lak Hok Station (RN09), Bangkok. Gives developers clean, structured access to departure schedules without scraping.',
    tags: ['REST API', 'Node.js', 'Open Source'],
    category: 'Backend',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/red-line-api',
  },
  {
    name: 'container-tracker',
    icon: '📦',
    description:
      'ERP-style web dashboard for tracking shipping containers through their logistics lifecycle. Covers intake, location, status updates, and movement history in one centralised view.',
    tags: ['Full Stack', 'ERP', 'Dashboard'],
    category: 'Full Stack',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/container-tracker',
  },
  {
    name: 'translate-extension',
    icon: '🌐',
    description:
      'Browser extension for translating selected text on any webpage. Prioritised use-case coverage and translation correctness over the crop of existing extensions — handles edge cases they miss.',
    tags: ['Browser Extension', 'JavaScript', 'Chrome API'],
    category: 'Tool',
    year: '2025',
    githubUrl: 'https://github.com/T0b1e/translate-extension',
  },
  {
    name: 'rsu-register-assistance',
    icon: '🗓️',
    description:
      'Built so friends could actually coordinate before enrollment opens. Each person inputs their target classes and the site lays everyone\'s timetable side-by-side for the week — you can see at a glance which slots overlap and plan to register the same section together.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: '2024',
    githubUrl: 'https://github.com/T0b1e/rsu-register-assistance',
  },
  {
    name: 'Grade Prediction',
    icon: '📊',
    description:
      'Built for a friend in exam stress — scrapes his current grades via Selenium, then calculates the minimum final-exam score needed to hit each GPA tier. Prediction was correct.',
    tags: ['Python', 'HTML', 'CSS', 'JS', 'Selenium'],
    category: 'Full Stack',
    year: 'Jan 2026',
    githubUrl: 'https://github.com/T0b1e/grade-prediction',
  },
  {
    name: 'Taxi Fare (Flutter)',
    icon: '🚕',
    description:
      'Mobile app that calculates real-time taxi fares based on Thai pricing models. Uses continuous geolocation tracking from origin to current position.',
    tags: ['Flutter', 'Dart', 'Geolocation APIs'],
    category: 'Mobile',
    year: 'Dec 2023',
    githubUrl: 'https://github.com/T0b1e/taxi-fare-flutter',
    url: "taxi.narongkorn.com"

  },
  {
    name: 'Taxi Fare (Web)',
    icon: '🚖',
    description:
      'Web version addressing Thai taxi scams — gives passengers a real-time fare reference so they can spot tampered meters or overcharging on the spot.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: 'Aug 2025',
    githubUrl: 'https://github.com/T0b1e/taxi-fare-web',
  },
  {
    name: 'RandomPeeRaHad',
    icon: '🎴',
    description:
      'Randomised Thai สายรหัส (code-line) pairing system. Seniors fill a form with their detail and a hint; juniors get matched randomly. Each card reveals just enough to make the reveal fun.',
    tags: ['Next.js', 'Swiper.js', 'Google Apps Script'],
    category: 'Full Stack',
    year: 'Sep 2023',
    githubUrl: 'https://github.com/T0b1e/RandomPeeRaHad',
  },
  {
    name: 'Kmap 3D',
    icon: '🧊',
    description:
      'A 3D K-map solver built with Three.js. The cube matrix renders correctly, but the grouping algorithm proved non-trivial — K-map can return multiple valid groupings, making a definitive solution hard to pin down.',
    tags: ['Three.js'],
    category: 'Full Stack',
    year: 'Jul 2025',
    githubUrl: 'https://github.com/T0b1e/kmap-3d',
    wip: true,
  },
  {
    name: 'Sudoku Solver',
    icon: '🔢',
    description:
      'Started with brute-force backtracking, then researched true ML approaches for Sudoku (nearly impossible). Ended up learning a new model and foundational AI math through MDN as a side effect.',
    tags: ['Python', 'ML'],
    category: 'Full Stack',
    year: 'Mar 2025',
    githubUrl: 'https://github.com/T0b1e/sudoku-solver',
  },
  {
    name: 'Library System',
    icon: '📚',
    description:
      'Offline desktop app for university library operations — book rentals, catalogue browsing, availability checks, and seat/room reservations with time-slot visibility.',
    tags: ['C#', '.NET', 'Windows Form'],
    category: 'Tool',
    year: 'Dec 2023',
    githubUrl: 'https://github.com/T0b1e/library-system',
  },
  {
    name: 'takeOutBullet',
    icon: '✂️',
    description:
      'Strips bullet points, broken indentation, and stray characters from lecture-slide code before you paste it into your IDE — saves five minutes of manual cleanup per session.',
    tags: ['C#', '.NET', 'Windows Form'],
    category: 'Tool',
    year: 'Aug 2024',
    githubUrl: 'https://github.com/T0b1e/takeOutBullet',
  },
  {
    name: 'Reality Font-Size',
    icon: '🔤',
    description:
      'Tool to preview font sizes at real-world scale for large-format printing. Built while managing grad arch design — cuts out the paper-printout-and-hold-up loop entirely.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Tool',
    year: 'Dec 2024',
    githubUrl: 'https://github.com/T0b1e/reality-font-size',
  },
  {
    name: 'Discord Server Bot',
    icon: '🤖',
    description:
      'Discord bot that verifies users as students against a JSON roster and assigns roles automatically. Built for a major faculty server.',
    tags: ['Python'],
    category: 'Backend',
    year: 'Jul 2023',
    githubUrl: 'https://github.com/T0b1e/discord-server-bot',
  },
  {
    name: 'Guess the Color',
    icon: '🎨',
    description:
      'Classic RGB colour-guessing game — built to cement HTML, CSS, and JS fundamentals through hands-on practice.',
    tags: ['HTML', 'CSS', 'JS'],
    category: 'Full Stack',
    year: 'Aug 2024',
    githubUrl: 'https://github.com/T0b1e/guess-the-color',
  },
  {
    name: 'QuickMath',
    icon: '➗',
    description: 'Fast arithmetic practice tool built in C as a class project.',
    tags: ['C'],
    category: 'Tool',
    year: 'Sep 2023',
    githubUrl: 'https://github.com/T0b1e/quickmath',
  },
  {
    name: 'Color Meter (Color Picker)',
    icon: '➗',
    description: "I have a problem: when trying to find the color code of my wall for a decorating project, all I could find were app-only options, no browser-based tools. That's why I decided to make my own.",
    tags: ['Vue.js'],
    category: 'Tool',
    year: 'Sep 2023',
    url: 'https://color-meter.narongkorn.com',
    githubUrl: 'https://github.com/T0b1e/color-meter',
  },
  {
    name: 'Cam2c',
    icon: '➗',
    description: "Machine learning project for real-time detection and counting of ice bags on a conveyor belt, using CCTV via the RTSP protocol.",
    tags: ['Vue.js'],
    category: 'Tool',
    year: 'Sep 2023',
    githubUrl: 'https://github.com/T0b1e/cam2c',
  },
  {
    name: 'Faktuan',
    icon: '➗',
    description: "Back in school, did you ever forget your homework, wear the wrong outfit for a special day, miss a class, or not know when a teacher was absent or a day was free? That's why I built this — a helper that reminds you of upcoming tasks right in your chat group or personal chat (currently supports the LINE app only).",
    tags: ['Vue.js'],
    category: 'Tool',
    year: 'Sep 2023',
    url: 'https://fak-tuan.narongkorn.com',
    githubUrl: 'https://github.com/T0b1e/fak-tuan',
  },
]

const filtered = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  const list = projects.filter((p) => {
    const matchesCategory = activeFilter.value === 'All' || p.category === activeFilter.value
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    const matchesGithub = !filterHasGithub.value || !!p.githubUrl
    const matchesUrl = !filterHasUrl.value || !!(p.liveUrl || p.url)
    return matchesCategory && matchesSearch && matchesGithub && matchesUrl
  })

  if (sortOrder.value === 'newest') return [...list].sort((a, b) => yearToNum(b.year) - yearToNum(a.year))
  if (sortOrder.value === 'oldest') return [...list].sort((a, b) => yearToNum(a.year) - yearToNum(b.year))
  return list
})

const displayedProjects = computed(() => {
  const list = filtered.value
  if (showAll.value || list.length <= INITIAL_COUNT) return list
  return list.slice(0, INITIAL_COUNT)
})

const hiddenCount = computed(() => Math.max(0, filtered.value.length - INITIAL_COUNT))

watch([activeFilter, searchQuery, filterHasGithub, filterHasUrl], () => { showAll.value = false; sortOrder.value = 'default' })

onMounted(() => {
  if (!sectionRef.value) return

  gsap.fromTo(sectionRef.value.querySelectorAll('.reveal-up'), { y: 40, opacity: 0 }, {
    y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: sectionRef.value, start: 'top 75%' },
  })

  gsap.fromTo('.project-card', { y: 50, opacity: 0 }, {
    y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: gridRef.value, start: 'top 80%' },
  })
})

function onMouseMove(e: MouseEvent, el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  el.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(4px)`
  el.style.transition = 'transform 0.1s ease'
}

function onMouseLeave(el: HTMLElement) {
  el.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg) translateZ(0px)'
  el.style.transition = 'transform 0.5s ease'
}

const imgErrors = ref<Record<string, boolean>>({})
function onImgError(name: string) {
  imgErrors.value[name] = true
}
</script>

<template>
  <section id="projects" ref="sectionRef" class="py-28 bg-[#FAFAF8] projects-serif">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Label -->
      <div class="reveal-up flex items-center gap-4 mb-4">
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Projects</span>
        <span class="h-px w-16 bg-[#E8E4DC]" />
      </div>

      <div class="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
        <h2 class="text-4xl md:text-5xl font-bold text-[#1C1C1E]">Things I've built</h2>
        <a href="https://github.com/T0b1e" target="_blank" rel="noopener" data-hover
          class="text-sm text-[#6B7280] hover:text-[#2563EB] transition-colors link-underline flex-shrink-0">
          View all on GitHub →
        </a>
      </div>

      <p class="reveal-up text-[#6B7280] font-thai mb-8 max-w-lg">
        Most of my project are came from something i met in daily life that i want to solve it, or just a random idea
        that i want to try it out.
      </p>

      <!-- Search + Filters -->
      <div class="reveal-up flex flex-col gap-4 mb-10">
        <!-- Search bar -->
        <div class="relative">
          <svg viewBox="0 0 20 20"
            class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280] fill-current pointer-events-none"
            xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clip-rule="evenodd" />
          </svg>
          <input v-model="searchQuery" type="text" placeholder="Search by name, tech, or keyword…"
            class="w-full pl-11 pr-10 py-3 bg-white border border-[#E8E4DC] rounded-full text-sm text-[#1C1C1E] placeholder-[#6B7280] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all duration-200" />
          <button v-if="searchQuery"
            class="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1C1C1E] transition-colors"
            @click="searchQuery = ''">
            <svg viewBox="0 0 20 20" class="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd" />
            </svg>
          </button>
        </div>

        <!-- Category filters + result count -->
        <div class="flex flex-wrap items-center gap-2">
          <button v-for="f in filters" :key="f" data-hover
            class="px-4 py-1.5 text-sm font-medium rounded-full border transition-all duration-200" :class="activeFilter === f
              ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
              : 'bg-transparent text-[#6B7280] border-[#E8E4DC] hover:border-[#2563EB] hover:text-[#2563EB]'
              " @click="activeFilter = f">
            {{ f }}
          </button>
          <!-- Checkbox filters -->
          <label class="flex items-center gap-1.5 cursor-pointer select-none group">
            <input type="checkbox" v-model="filterHasGithub"
              class="w-3.5 h-3.5 rounded border-[#E8E4DC] accent-[#1C1C1E] cursor-pointer" />
            <span class="text-xs text-[#6B7280] group-hover:text-[#1C1C1E] transition-colors flex items-center gap-1">
              <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </span>
          </label>
          <label class="flex items-center gap-1.5 cursor-pointer select-none group">
            <input type="checkbox" v-model="filterHasUrl"
              class="w-3.5 h-3.5 rounded border-[#E8E4DC] accent-[#2563EB] cursor-pointer" />
            <span class="text-xs text-[#6B7280] group-hover:text-[#2563EB] transition-colors flex items-center gap-1">
              <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z" />
                <path
                  d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z" />
              </svg>
              Live URL
            </span>
          </label>

          <div class="ml-auto flex items-center gap-3">
            <!-- Timeline sort toggle -->
            <div class="flex items-center gap-1 p-1 bg-white border border-[#E8E4DC] rounded-full">
              <button class="px-3 py-1 text-xs font-medium rounded-full transition-all duration-200"
                :class="sortOrder === 'newest' ? 'bg-[#1C1C1E] text-white' : 'text-[#6B7280] hover:text-[#1C1C1E]'"
                @click="sortOrder = sortOrder === 'newest' ? 'default' : 'newest'">↓ Newest</button>
              <button class="px-3 py-1 text-xs font-medium rounded-full transition-all duration-200"
                :class="sortOrder === 'oldest' ? 'bg-[#1C1C1E] text-white' : 'text-[#6B7280] hover:text-[#1C1C1E]'"
                @click="sortOrder = sortOrder === 'oldest' ? 'default' : 'oldest'">↑ Oldest</button>
            </div>
            <span class="text-xs text-[#6B7280]">
              {{ filtered.length }} project{{ filtered.length !== 1 ? 's' : '' }}
            </span>
          </div>
        </div>
      </div>

      <!-- Projects grid -->
      <div ref="gridRef" class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="project in displayedProjects" :key="project.name"
          class="project-card group relative bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden flex flex-col cursor-default hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-[#2563EB]/5 transition-all duration-300"
          :class="project.featured ? 'ring-1 ring-[#93C5FD]' : ''" data-hover
          @mousemove="onMouseMove($event, $event.currentTarget as HTMLElement)"
          @mouseleave="onMouseLeave($event.currentTarget as HTMLElement)">
          <!-- Image area -->
          <div class="relative h-36 overflow-hidden flex-shrink-0">
            <!-- Real image -->
            <img v-if="project.image && !imgErrors[project.name]" :src="project.image" :alt="project.name"
              class="w-full h-full object-cover" @error="onImgError(project.name)" />
            <!-- Fallback gradient -->
            <div v-else
              :class="`w-full h-full bg-gradient-to-br ${cardBg(project.category)} flex items-center justify-center`">
              <span class="text-6xl opacity-25 select-none">{{ project.icon }}</span>
            </div>

            <!-- URL links — top left -->
            <div class="absolute top-2.5 left-2.5 flex gap-1.5">
              <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" rel="noopener" data-hover
                class="flex items-center gap-1 px-2 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 text-[#1C1C1E] hover:bg-[#1C1C1E] hover:text-white transition-all duration-200 shadow-sm"
                @click.stop>
                <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                <span class="text-[10px] font-semibold leading-none">GitHub</span>
              </a>
              <a v-if="project.liveUrl || project.url" :href="project.liveUrl ?? `https://${project.url}`"
                target="_blank" rel="noopener" data-hover
                class="flex items-center gap-1 px-2 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all duration-200 shadow-sm"
                @click.stop>
                <svg viewBox="0 0 16 16" class="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z" />
                  <path
                    d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z" />
                </svg>
                <span class="text-[10px] font-semibold leading-none">Live</span>
              </a>
            </div>

            <!-- Badges — top right -->
            <div class="absolute top-2.5 right-2.5 flex gap-1.5">
              <span v-if="project.wip"
                class="text-[10px] font-semibold text-orange-500 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">WIP</span>
              <span v-else-if="project.featured"
                class="text-[10px] font-semibold text-[#2563EB] bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">Featured</span>
            </div>
          </div>

          <!-- Card body -->
          <div class="p-5 flex flex-col gap-3 flex-1">
            <!-- Header -->
            <div class="flex items-start gap-3">
              <div
                class="w-9 h-9 rounded-xl bg-[#FAFAF8] border border-[#E8E4DC] flex items-center justify-center flex-shrink-0 text-lg">
                {{ project.icon }}
              </div>
              <div class="min-w-0 pt-0.5">
                <h3 class="font-bold text-[#1C1C1E] text-sm leading-snug">{{ project.name }}</h3>
                <span class="text-[10px] font-medium text-[#2563EB]">{{ project.category }} · {{ project.year }}</span>
              </div>
            </div>

            <!-- Description -->
            <p class="text-sm text-[#6B7280] leading-relaxed flex-1">{{ project.description }}</p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5">
              <span v-for="tag in project.tags.slice(0, 4)" :key="tag"
                class="text-[10px] font-medium px-2 py-0.5 bg-[#FAFAF8] border border-[#E8E4DC] rounded-full text-[#6B7280]">
                {{ tag }}
              </span>
              <span v-if="project.tags.length > 4"
                class="text-[10px] font-medium px-2 py-0.5 bg-[#FAFAF8] border border-[#E8E4DC] rounded-full text-[#6B7280]">
                +{{ project.tags.length - 4 }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div v-if="filtered.length === 0" class="flex flex-col items-center justify-center py-20 gap-3">
        <span class="text-4xl">🔍</span>
        <p class="text-[#1C1C1E] font-medium">No projects match "<span class="text-[#2563EB]">{{ searchQuery }}</span>"
        </p>
        <button class="text-sm text-[#6B7280] hover:text-[#2563EB] transition-colors"
          @click="searchQuery = ''; activeFilter = 'All'">
          Clear filters
        </button>
      </div>

      <!-- View More / Show Less -->
      <div v-if="hiddenCount > 0 || showAll" class="flex justify-center mt-10">
        <button data-hover
          class="group inline-flex items-center gap-2.5 px-7 py-3 border border-[#E8E4DC] text-sm font-medium text-[#6B7280] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] transition-all duration-300"
          @click="showAll = !showAll">
          <span v-if="!showAll">Show {{ hiddenCount }} more projects</span>
          <span v-else>Show less</span>
          <svg viewBox="0 0 16 16" class="w-3.5 h-3.5 fill-current transition-transform duration-300"
            :class="showAll ? 'rotate-180' : ''" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-serif {
  font-family: 'Krub', 'Sarabun', sans-serif;
}
</style>
