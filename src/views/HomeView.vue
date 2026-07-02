<script setup lang="ts">
import HeroSection from '@/components/sections/HeroSection.vue'
import TechStack from '@/components/sections/TechStack.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import LatestPostTeaser from '@/components/sections/LatestPostTeaser.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import PhotoBoothSection from '@/components/sections/PhotoBoothSection.vue'
import Footer from '@/components/layout/Footer.vue'
</script>

<template>
  <main>
    <HeroSection />
    <TechStack />
    <ProjectsSection />
    <ExperienceSection />
    <!-- <LatestPostTeaser /> -->
    <ContactSection />
    <PhotoBoothSection />
    <Footer />
  </main>
</template>
