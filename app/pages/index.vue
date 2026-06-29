<script setup lang="ts">
import { portfolio } from "~/data/portfolio";
</script>

<template>
  <div class="bg-slate-950 text-white">

    <Navbar />

    <HeroSection
      :hero="portfolio.hero"
    />

    <AboutSection
      :about="portfolio.about"
    />

    <SkillsSection
      :skills="portfolio.skills"
    />

    <ExperienceSection
      :experience="portfolio.experience"
    />

    <ProjectsSection
      :projects="portfolio.projects"
    />

    <ContactSection
      :contact="portfolio.contact"
    />

    <Footer />

  </div>
</template>