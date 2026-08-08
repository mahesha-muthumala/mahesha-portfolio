<script setup lang="ts">
import type { SkillCategory } from "~/types/portfolio";

const { skills } = defineProps<{
  skills: SkillCategory[]
}>()
</script>

<template>
  <section
    id="skills"
    class="py-20 lg:py-24"
  >
    <div
      class="max-w-7xl mx-auto px-4 md:px-6"
    >
      <!-- Heading -->

      <div class="text-center">
        <p
          class="
            uppercase
            tracking-[4px]
            md:tracking-[6px]
            text-blue-400
            font-semibold
            text-sm
          "
        >
          SKILLS
        </p>

        <h2
          class="
            text-3xl
            sm:text-4xl
            lg:text-5xl
            font-bold
            mt-4
          "
        >
          Technologies I Work With
        </h2>

        <p
          class="
            text-slate-400
            mt-6
            max-w-2xl
            mx-auto
            leading-8
          "
        >
          Technologies and tools I use to build scalable,
          maintainable and modern software solutions.
        </p>
      </div>

      <!-- Cards -->

      <div
        class="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
          lg:gap-8
          mt-16
        "
      >
        <div
          v-for="category in skills"
          :key="category.category"
          class="
            rounded-3xl
            border
            border-slate-800
            bg-slate-900/60
            backdrop-blur
            p-6
            md:p-8
            hover:-translate-y-2
            hover:border-blue-500
            transition-all
            duration-300
          "
        >
          <h3
            class="
              text-xl
              md:text-2xl
              font-bold
              mb-8
              text-center
              lg:text-left
            "
          >
            {{ category.category }}
          </h3>

          <div
            class="
              flex
              flex-wrap
              justify-center
              lg:justify-start
              gap-3
            "
          >
            <span
              v-for="item in category.items"
              :key="item"
              class="
                px-4
                py-2
                rounded-full
                bg-slate-800
                text-sm
                md:text-base
                hover:bg-blue-600
                transition
                duration-300
              "
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>