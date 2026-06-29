<script setup lang="ts">
import type { Hero } from "~/types/portfolio";

const { hero } = defineProps<{
  hero: Hero;
}>();
</script>

<template>
  <section
    id="home"
    class="relative min-h-screen flex items-center overflow-hidden pt-24"
  >
    <!-- Background -->
    <div
      class="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950"
    />

    <!-- Blue Glow -->
    <div
      class="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-blue-600/20 blur-[180px]"
    />

    <!-- Grid -->
    <div
      class="absolute inset-0 opacity-[0.05]"
      style="
        background-image:
          linear-gradient(to right,#ffffff 1px,transparent 1px),
          linear-gradient(to bottom,#ffffff 1px,transparent 1px);
        background-size:60px 60px;
      "
    />

    <div
      class="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-16 items-center"
    >
      <!-- LEFT -->

      <div class="flex flex-col justify-between h-full">

        <!-- Badge -->

        <div
          class="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-slate-700 bg-slate-900/70 backdrop-blur"
        >
          <span
            class="w-3 h-3 rounded-full bg-green-400 animate-pulse"
          />

          <span class="text-sm text-slate-300">
            Available for Full-Time Opportunities
          </span>
        </div>

        <!-- Heading -->

        <h1
          class="mt-8 text-6xl md:text-7xl font-extrabold leading-tight"
        >
          {{ hero.name }}
        </h1>

        <!-- Title -->

        <h2
          class="mt-6 text-3xl font-semibold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent"
        >
          {{ hero.title }}
        </h2>

        <!-- Summary -->

        <p
          class="mt-8 max-w-lg text-lg leading-9 text-slate-300"
        >
          {{ hero.summary }}
        </p>

        <!-- Buttons -->

        <div
          class="mt-12 flex flex-wrap gap-6 mb-24"
        >

          <a
            :href="hero.resume"
            target="_blank"
            class="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-medium hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-blue-900/40"
          >
            <Icon
              name="heroicons:arrow-down-tray"
              size="22"
            />

            Download Resume
          </a>

          <a
            :href="hero.socials.github"
            target="_blank"
            class="flex items-center gap-2 rounded-xl border border-slate-700 px-7 py-4 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300"
          >
            <Icon
              name="mdi:github"
              size="22"
            />

            GitHub
          </a>

          <a
            :href="hero.socials.linkedin"
            target="_blank"
            class="flex items-center gap-2 rounded-xl border border-slate-700 px-7 py-4 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300"
          >
            <Icon
              name="mdi:linkedin"
              size="22"
            />

            LinkedIn
          </a>

        </div>

      </div>

      <!-- RIGHT -->

      <div class="flex justify-center">

        <div class="relative">

          <!-- Glow -->

          <div
            class="absolute inset-0 rounded-full bg-blue-500 blur-[80px] opacity-40 animate-pulse"
          />

          <!-- Ring -->

          <div
            class="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 animate-spin"
            style="animation-duration:12s;"
          />

          <!-- Image -->

          <img
            :src="hero.profileImage"
            :alt="hero.name"
            class="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-8 border-slate-900 object-cover"
          />

        </div>

      </div>

    </div>

    <!-- Scroll Indicator -->

    <a
      href="#about"
      class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-400 hover:text-white transition"
    >
      <span class="text-sm mb-2">Scroll</span>

      <Icon
        name="heroicons:chevron-double-down"
        size="32"
        class="animate-bounce"
      />
    </a>

  </section>
</template>