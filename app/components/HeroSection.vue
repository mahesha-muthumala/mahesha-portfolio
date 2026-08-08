<script setup lang="ts">
import type { Hero } from "~/types/portfolio";

const { hero } = defineProps<{
  hero: Hero;
}>();
</script>

<template>
  <section
    id="home"
    class="relative min-h-screen overflow-hidden pt-32 pb-24 lg:pt-28 lg:pb-32"
  >
    <!-- Background -->

    <div
      class="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950"
    />

    <!-- Glow -->

    <div
      class="
        absolute
        top-20
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[500px]
        lg:w-[900px]
        lg:h-[900px]
        rounded-full
        bg-blue-600/20
        blur-[150px]
      "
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

    <!-- Content -->

    <div
      class="
        relative z-10
        max-w-7xl
        mx-auto
        w-full
        px-4
        md:px-6
        lg:px-8
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-16
        lg:gap-24
        items-center
      "
    >
      <!-- LEFT -->

      <div
        class="
          order-2 lg:order-1
          flex flex-col
          items-center lg:items-start
          text-center lg:text-left
        "
      >
        <!-- Badge -->

        <div
          class="
            inline-flex
            flex-wrap
            justify-center lg:justify-start
            items-center
            gap-3
            px-5 py-2
            rounded-full
            border border-slate-700
            bg-slate-900/70
            backdrop-blur
          "
        >
          <span
            class="w-3 h-3 rounded-full bg-green-400 animate-pulse"
          />

          <span
            class="text-sm text-slate-300"
          >
            Available for Full-Time Opportunities
          </span>
        </div>

        <!-- Name -->

        <h1
          class="
            mt-8
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            font-extrabold
            leading-tight
          "
        >
          {{ hero.name }}
        </h1>

        <!-- Title -->

        <h2
          class="
            mt-6
            text-2xl
            md:text-3xl
            font-semibold
            bg-gradient-to-r
            from-blue-400
            to-cyan-300
            bg-clip-text
            text-transparent
          "
        >
          {{ hero.title }}
        </h2>

        <!-- Summary -->

        <p
          class="
            mt-8
            max-w-2xl
            text-base
            md:text-lg
            leading-8
            text-slate-300
            mx-auto lg:mx-0
          "
        >
          {{ hero.summary }}
        </p>
      </div>

      <!-- RIGHT -->

      <div
        class="
          order-1
          lg:order-2
          flex
          justify-center
        "
      >
        <div class="relative">
          <!-- Glow -->

          <div
            class="
              absolute
              inset-0
              rounded-full
              bg-blue-500
              blur-[80px]
              opacity-40
              animate-pulse
            "
          />

          <!-- Rotating Ring -->

          <div
            class="
              absolute
              -inset-2
              rounded-full
              bg-gradient-to-r
              from-blue-500
              via-cyan-400
              to-blue-600
              animate-spin
            "
            style="animation-duration:12s;"
          />

          <!-- Profile -->

          <img
            :src="hero.profileImage"
            :alt="hero.name"
            class="
              relative
              w-56
              h-56
              sm:w-64
              sm:h-64
              md:w-72
              md:h-72
              lg:w-80
              lg:h-80
              rounded-full
              border-8
              border-slate-900
              object-cover
            "
          />
        </div>
      </div>
    </div>

    <!-- Social Links -->

    <div
      class="
        relative
        z-10
        max-w-7xl
        mx-auto
        w-full
        px-4
        md:px-6
        lg:px-8
        mt-16
      "
    >
      <div
        class="
          flex
          flex-wrap
          justify-center
          items-center
          gap-4
        "
      >

        <!-- Resume -->

        <a
          :href="hero.resume"
          target="_blank"
          class="
            flex
            items-center
            justify-center
            gap-2
            w-full
            sm:w-auto
            rounded-xl
            bg-blue-600
            px-7
            py-4
            font-medium
            hover:bg-blue-700
            hover:-translate-y-1
            transition-all
            duration-300
            shadow-lg
            shadow-blue-900/40
          "
        >
          <Icon
            name="heroicons:arrow-down-tray"
            size="22"
          />

          Download Resume
        </a>

        <!-- GitHub -->

        <a
          :href="hero.socials.github"
          target="_blank"
          rel="noopener noreferrer"
          class="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-slate-700
            bg-slate-900/40
            px-7
            py-4
            hover:bg-slate-800
            hover:border-blue-500
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >
          <Icon
            name="mdi:github"
            size="22"
          />

          GitHub
        </a>

        <!-- LinkedIn -->

        <a
          :href="hero.socials.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-slate-700
            bg-slate-900/40
            px-7
            py-4
            hover:bg-slate-800
            hover:border-blue-500
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >
          <Icon
            name="mdi:linkedin"
            size="22"
          />

          LinkedIn
        </a>

        <!-- Medium -->

        <a
          :href="hero.socials.medium"
          target="_blank"
          rel="noopener noreferrer"
          class="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-slate-700
            bg-slate-900/40
            px-7
            py-4
            hover:bg-slate-800
            hover:border-blue-500
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >
          <Icon
            name="mdi:medium"
            size="22"
          />

          Medium
        </a>

      </div>
    </div>

    <!-- Scroll -->

    <a
      href="#about"
      class="
        hidden md:flex
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
        flex-col
        items-center
        text-slate-400
        hover:text-white
        transition
      "
    >
      <span class="text-sm mb-2">
        Scroll
      </span>

      <Icon
        name="heroicons:chevron-double-down"
        size="32"
        class="animate-bounce"
      />
    </a>
  </section>
</template>