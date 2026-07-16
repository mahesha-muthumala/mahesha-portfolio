<script setup lang="ts">
import type { Project } from "~/types/portfolio";

const { projects } = defineProps<{
  projects: Project[]
}>()
</script>

<template>
  <section
    id="projects"
    class="py-20 lg:py-32"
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
          PROJECTS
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
          Things I've Built
        </h2>

        <p
          class="
            text-slate-400
            mt-6
            max-w-3xl
            mx-auto
            leading-8
            text-base
            md:text-lg
          "
        >
          A collection of personal projects and enterprise
          solutions that demonstrate my experience in
          frontend development, workflow automation and
          software engineering.
        </p>
      </div>

      <!-- Projects -->

      <div
        class="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-8
          lg:gap-10
          mt-16
          lg:mt-20
        "
      >
        <ProjectCard
          v-for="project in projects"
          :key="project.name"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>