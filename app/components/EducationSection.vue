
<script setup lang="ts">
import type { Education } from "~/types/portfolio";

const { education } = defineProps<{
  education: Education[];
}>();
</script>

<template>
  <section
    id="education"
    class="py-20 lg:py-24"
  >
    <div class="max-w-7xl mx-auto px-4 md:px-6">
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
          EDUCATION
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
          Academic Background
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
          My academic foundation in software engineering and technology.
        </p>
      </div>

      <!-- Education Cards -->
      <div class="mt-16 space-y-6">
        <div
          v-for="item in education"
          :key="item.degree"
          class="
            group
            w-full
            rounded-3xl
            border
            border-slate-800
            bg-slate-900/60
            backdrop-blur
            p-6
            md:p-8
            lg:p-10
            hover:border-blue-500
            transition-all
            duration-300
          "
        >
          <div
            class="
              flex
              flex-col
              md:flex-row
              md:items-start
              md:justify-between
              gap-4
            "
          >
            <div>
              <h3
                class="
                  text-xl
                  md:text-2xl
                  font-bold
                  group-hover:text-blue-400
                  transition
                "
              >
                {{ item.degree }}
              </h3>

              <p
                v-if="item.institution"
                class="text-blue-400 mt-3 font-medium"
              >
                {{ item.institution }}
              </p>
            </div>

            <span
              class="
                inline-flex
                items-center
                w-fit
                rounded-full
                bg-slate-800
                px-4
                py-2
                text-sm
                text-slate-300
              "
            >
              {{ item.year }}
            </span>
          </div>

          <div
            v-if="item.result || item.description"
            class="mt-6 border-t border-slate-800 pt-6"
          >
            <p
              v-if="item.result"
              class="text-slate-200 font-medium"
            >
              {{ item.result }}
            </p>

            <p
              v-if="item.description"
              class="text-slate-400 mt-3 leading-7"
            >
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
