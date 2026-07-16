<script setup lang="ts">
import type { Project } from "~/types/portfolio";

const { project } = defineProps<{
  project: Project
}>()
</script>

<template>

<div
class="
group
rounded-3xl
overflow-hidden
border
border-slate-800
bg-slate-900/70
backdrop-blur
hover:border-blue-500
transition-all
duration-500
hover:-translate-y-3
"
>

  <!-- Image -->

  <div class="overflow-hidden">

    <img
      :src="project.image"
      :alt="project.name"
      class="
        w-full
        h-52
        sm:h-60
        md:h-64
        object-cover
        group-hover:scale-105
        transition
        duration-500
      "
    />

  </div>

  <!-- Content -->

  <div
    class="
      p-6
      md:p-8
    "
  >

    <!-- Title -->

    <h3
      class="
        text-xl
        md:text-2xl
        font-bold
      "
    >
      {{ project.name }}
    </h3>

    <!-- Description -->

    <p
      class="
        mt-4
        leading-7
        md:leading-8
        text-slate-300
        text-sm
        md:text-base
      "
    >
      {{ project.description }}
    </p>

    <!-- Technologies -->

    <div
      class="
        flex
        flex-wrap
        gap-2
        mt-6
      "
    >

      <span
        v-for="tech in project.technologies"
        :key="tech"
        class="
          px-4
          py-2
          rounded-full
          bg-blue-600/20
          text-blue-300
          text-sm
        "
      >
        {{ tech }}
      </span>

    </div>

    <!-- Links -->

    <div
      class="
        flex
        flex-col
        sm:flex-row
        gap-4
        mt-8
      "
    >

      <a
        v-if="project.github"
        :href="project.github"
        target="_blank"
        class="
          flex
          items-center
          justify-center
          gap-2
          px-5
          py-3
          rounded-xl
          border
          border-slate-700
          hover:bg-slate-800
          hover:text-blue-400
          transition
        "
      >
        <Icon
          name="mdi:github"
          size="22"
        />

        GitHub
      </a>

      <a
        v-if="project.demo"
        :href="project.demo"
        target="_blank"
        class="
          flex
          items-center
          justify-center
          gap-2
          px-5
          py-3
          rounded-xl
          border
          border-slate-700
          hover:bg-slate-800
          hover:text-blue-400
          transition
        "
      >
        <Icon
          name="heroicons:globe-alt"
          size="22"
        />

        Live Demo
      </a>

    </div>

  </div>

</div>

</template>