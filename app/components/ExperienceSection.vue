<script setup lang="ts">
import type { Experience } from "~/types/portfolio";

const { experience } = defineProps<{
  experience: Experience[];
}>();
</script>

<template>
  <section id="experience" class="py-32">
    <div class="max-w-6xl mx-auto px-6">
      <p class="uppercase tracking-[6px] text-blue-400 font-semibold">
        EXPERIENCE
      </p>

      <h2 class="text-5xl font-bold mt-4">
        Professional Journey
      </h2>

      <div class="relative mt-20">

        <!-- Vertical Line -->
        <div
          class="absolute left-5 top-0 bottom-0 w-1 bg-slate-800"
        />

        <div
          v-for="job in experience"
          :key="job.title + job.startDate"
          class="relative pl-16 pb-16"
        >

          <!-- Timeline Dot -->

          <div
            class="absolute left-0 top-3 w-10 h-10 rounded-full bg-blue-600 border-4 border-slate-950 flex items-center justify-center"
          >
            <div class="w-3 h-3 rounded-full bg-white"></div>
          </div>

          <!-- Card -->

          <div
            class="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-lg p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
          >

            <div
              class="flex flex-col md:flex-row md:justify-between md:items-center gap-2"
            >
              <div>
                <h3 class="text-2xl font-bold">
                  {{ job.title }}
                </h3>

                <p class="text-blue-400 mt-1">
                  {{ job.company }}
                </p>
              </div>

              <span class="text-slate-400">
                {{ job.startDate }} —
                {{ job.endDate ?? "Present" }}
              </span>
            </div>

            <ul
              class="mt-6 space-y-3 text-slate-300"
            >
              <li
                v-for="item in job.responsibilities"
                :key="item"
                class="flex items-start gap-3"
              >
                <Icon
                  name="heroicons:check-circle"
                  class="text-blue-400 mt-1"
                />

                <span>{{ item }}</span>
              </li>
            </ul>

            <div
              class="flex flex-wrap gap-3 mt-8"
            >
              <span
                v-for="tech in job.technologies"
                :key="tech"
                class="rounded-full bg-blue-600/20 text-blue-300 px-4 py-2 text-sm"
              >
                {{ tech }}
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  </section>
</template>