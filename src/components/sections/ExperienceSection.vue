<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const timelineRef = ref<HTMLElement | null>(null)

type RoleType = 'Freelance' | 'Internship' | 'Part-time'

const experiences: {
  roleType: RoleType
  role: string
  company: string
  period: string
  duration: string
  stack: string[]
  bullets: string[]
  featured?: boolean
  comingSoon?: string
}[] = [
    {
      roleType: 'Freelance',
      role: 'Full-Stack Developer',
      company: 'PURE WATER & ICE COMPANY LIMITED',
      period: 'Aug 2025 – Present',
      duration: 'Ongoing',
      stack: ['Next.js', 'ElysiaJS', 'PostgreSQL'],
      bullets: [
        'Designed and deployed a full-scale ERP',
        'Developed and implemented a back-office system featuring a dashboard, master data management, and system utilities including automated logistics workflows for Goods Receipt (GR), Goods Issue (GI), and inventory movement',
        'Built a Progressive Web App (PWA) enabling on-site operators to perform mobile item searches, location management, QR lookups, and schedule tracking via an integrated calendar',
        'Smart Camera: Detected and counted ice bags on a conveyor belt, sending data to Google Sheets in real time',
        'DIY RFID Fingerprinting: Implemented a microcontroller to send data to Google Sheets in real time',
      ],
      featured: true,
      comingSoon: 'ERP Container-Tracker',
    },
    {
      roleType: 'Internship',
      role: 'Full-Stack Developer',
      company: 'TaladHub',
      period: 'May 2025 – Aug 2025',
      duration: '3 months',
      stack: ['Angular', 'C# .NET', 'PostgreSQL', 'JasperReports'],
      bullets: [
        'Contributed to the core development of the TaladHub backoffice, a centralized management platform for Thai fresh markets',
        'Designed, developed, and deployed master data management and system utilities modules and invoice transaction system',
        'Built a Report Issue workflow to streamline vendor maintenance requests',
        'Integrated LINE LIFF to facilitate real-time communication and service workflows for market vendors',
      ],
    },
    {
      roleType: 'Part-time',
      role: 'Full-Stack Developer',
      company: 'PSU University Legal Department',
      period: 'Jun 2023 – Jan 2025',
      duration: '1.5 years',
      stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Joomla'],
      bullets: [
        'Proposal Submission Management (Jan 2025): Engineered a proposal submission system featuring full CRUD data management and a dynamic dashboard to ensure workflow transparency',
        'Work Log Recording (Oct 2024): Created a web-based activity tracking platform with file-attachment capabilities, advanced table filtering, and an automated monthly reporting dashboard for staff',
        'Joomla Automation (Jun 2023): Developed a monitoring script to audit Joomla versions across university subdomains and automatically email alerts to departmental technical support',
      ],
    },
  ]

const roleTypeMeta: Record<RoleType, { dot: string; badge: string; ring: string }> = {
  Freelance: { dot: 'bg-[#C9A227]', badge: 'text-[#C9A227] bg-[#C9A227]/10 border border-[#C9A227]/30', ring: 'ring-[#C9A227]/20' },
  Internship: { dot: 'bg-[#2563EB]', badge: 'text-[#2563EB] bg-[#EFF6FF] border border-[#93C5FD]/60', ring: 'ring-[#2563EB]/15' },
  'Part-time': { dot: 'bg-emerald-500', badge: 'text-emerald-700 bg-emerald-50 border border-emerald-200', ring: 'ring-emerald-100' },
}

onMounted(() => {
  if (!sectionRef.value) return

  gsap.fromTo(
    sectionRef.value.querySelectorAll('.reveal-up'),
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 75%' }
    },
  )

  gsap.fromTo(
    '.timeline-progress',
    { scaleY: 0 },
    {
      scaleY: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'top',
      scrollTrigger: { trigger: timelineRef.value, start: 'top 70%' }
    },
  )

  gsap.fromTo(
    '.timeline-item',
    { x: -30, opacity: 0 },
    {
      x: 0, opacity: 1, duration: 0.7, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: timelineRef.value, start: 'top 75%' }
    },
  )
})
</script>

<template>
  <section id="experience" ref="sectionRef" class="py-28 bg-white">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Label -->
      <div class="reveal-up flex items-center gap-4 mb-4">
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Experience</span>
        <span class="h-px w-16 bg-[#E8E4DC]" />
      </div>

      <h2 class="reveal-up text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-4">
        Internship &amp; Work
      </h2>
      <p class="reveal-up text-[#6B7280] font-thai mb-14 max-w-lg">
        ประสบการณ์จริงจากการฝึกงานและงาน freelance ตั้งแต่ระบบ ERP ขนาดใหญ่ไปจนถึง internal tools
      </p>

      <!-- Timeline -->
      <div ref="timelineRef" class="relative">
        <!-- Vertical line -->
        <div class="absolute left-5 top-0 bottom-0 w-px bg-[#E8E4DC]">
          <div class="timeline-progress absolute inset-0 bg-gradient-to-b from-[#2563EB] via-[#93C5FD] to-[#E8E4DC]" />
        </div>

        <div class="space-y-6 pl-14">
          <div v-for="(exp, i) in experiences" :key="i" class="timeline-item relative">
            <!-- Timeline dot -->
            <div class="absolute -left-9 top-3 w-4 h-4 rounded-full border-2 border-white shadow-md"
              :class="roleTypeMeta[exp.roleType].dot">
              <span class="absolute w-6 h-6 -top-1 -left-1 rounded-full opacity-20 animate-ping"
                :class="roleTypeMeta[exp.roleType].dot" style="animation-duration: 3s" />
            </div>

            <!-- Card -->
            <div
              class="group bg-[#FAFAF8] border border-[#E8E4DC] rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:border-transparent"
              :class="[exp.featured ? `ring-1 ${roleTypeMeta[exp.roleType].ring}` : 'hover:ring-1 hover:ring-[#E8E4DC]']">

              <!-- Top row: company + period -->
              <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div class="flex flex-col gap-1">
                  <!-- Company -->
                  <div class="flex items-center gap-2 flex-wrap">
                    <h3 class="font-bold text-[#1C1C1E] text-base leading-snug">{{ exp.company }}</h3>
                    <span v-if="exp.featured"
                      class="text-[10px] font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-full border border-[#93C5FD]/40">
                      Flagship
                    </span>
                  </div>
                  <!-- Role + type badge -->
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-medium text-[#6B7280]">{{ exp.role }}</span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      :class="roleTypeMeta[exp.roleType].badge">
                      {{ exp.roleType }}
                    </span>
                  </div>
                </div>
                <!-- Period -->
                <div class="text-right flex-shrink-0">
                  <p class="text-xs font-medium text-[#1C1C1E]">{{ exp.period }}</p>
                  <p class="text-xs text-[#6B7280] mt-0.5">{{ exp.duration }}</p>
                </div>
              </div>

              <!-- Divider -->
              <div class="h-px bg-[#E8E4DC] mb-4" />

              <!-- Bullet points -->
              <ul class="mb-4 space-y-2">
                <li v-for="bullet in exp.bullets" :key="bullet"
                  class="text-sm text-[#6B7280] leading-relaxed flex gap-2.5">
                  <span class="text-[#2563EB] flex-shrink-0 mt-0.5 font-semibold">›</span>
                  {{ bullet }}
                </li>
              </ul>

              <!-- Coming soon badge -->
              <div v-if="exp.comingSoon" class="mb-4">
                <span
                  class="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A227] bg-[#C9A227]/10 border border-[#C9A227]/30 px-3 py-1 rounded-full">
                  <span class="relative flex h-2 w-2">
                    <span
                      class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75" />
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-[#C9A227]" />
                  </span>
                  Coming Soon — {{ exp.comingSoon }}
                </span>
              </div>

              <!-- Tech stack chips -->
              <div class="flex flex-wrap gap-1.5 pt-1 border-t border-[#E8E4DC]">
                <span v-for="tech in exp.stack" :key="tech"
                  class="text-xs px-2.5 py-1 rounded-full bg-white border border-[#E8E4DC] text-[#6B7280] font-medium">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
