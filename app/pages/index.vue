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

  <EducationSection :education="portfolio.education" />

  <ContactSection 
    :name="portfolio.hero.name"
    :contact="portfolio.contact"
    :socials="portfolio.socials"
  />

  <Footer :name="portfolio.hero.name"/>
  
</template>