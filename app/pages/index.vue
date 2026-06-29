<script setup lang="ts">
import { portfolio } from "~/data/portfolio";
</script>

<template>
  <Navbar />

  <HeroSection :hero="portfolio.hero"/>

  <AboutSection :about="portfolio.about"/>

  <SkillsSection :skills="portfolio.skills"/>

  <ExperienceSection :experience="portfolio.experience"/>

  <ProjectsSection :projects="portfolio.projects"/>

  <!-- <ContactSection :contact="portfolio.contact"/> -->

  <Footer
    :name="portfolio.hero.name"
    :contact="portfolio.contact"
    :socials="portfolio.socials"
  />
</template>