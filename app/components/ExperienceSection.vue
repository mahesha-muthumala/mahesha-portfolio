<script setup lang="ts">
import type { Experience } from "~/types/portfolio";

const { experience } = defineProps<{
  experience: Experience[];
}>();
</script>

<template>
  <section
    id="experience"
    class="py-20 lg:py-24"
  >
    <div
      class="max-w-6xl mx-auto px-4 md:px-6"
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
          EXPERIENCE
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
          Professional Journey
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
          My career progression and professional experience
          in software engineering.
        </p>
      </div>

      <!-- Timeline -->

      <div
        class="relative mt-16 lg:mt-20"
      >
        <!-- Vertical line desktop only -->

        <div
          class="
            hidden
            md:block
            absolute
            left-5
            top-0
            bottom-0
            w-1
            bg-slate-800
          "
        />

        <div
          v-for="job in experience"
          :key="job.title + job.startDate"
          class="
            relative
            md:pl-16
            pb-10
            lg:pb-16
            last:pb-0
          "
        >
          <!-- Dot desktop only -->

          <div
            class="
              hidden
              md:flex
              absolute
              left-0
              top-3
              w-10
              h-10
              rounded-full
              bg-blue-600
              border-4
              border-slate-950
              items-center
              justify-center
            "
          >
            <div
              class="
                w-3
                h-3
                rounded-full
                bg-white
              "
            />
          </div>

          <!-- Card -->

          <div
            class="
              rounded-3xl
              border
              border-slate-800
              bg-slate-900/60
              backdrop-blur-lg
              p-6
              md:p-8
              hover:border-blue-500
              hover:-translate-y-2
              transition-all
              duration-300
            "
          >
            <!-- Header -->

            <div
              class="
                flex
                flex-col
                lg:flex-row
                lg:justify-between
                lg:items-center
                gap-4
              "
            >
              <div>
                <h3
                  class="
                    text-xl
                    md:text-2xl
                    font-bold
                  "
                >
                  {{ job.title }}
                </h3>

                <p
                  class="
                    text-blue-400
                    mt-1
                  "
                >
                  {{ job.company }}
                </p>
              </div>

              <span
                class="
                  text-slate-400
                  text-sm
                  md:text-base
                "
              >
                {{ job.startDate }}
                —
                {{ job.endDate ?? "Present" }}
              </span>
            </div>

            <!-- Responsibilities -->

            <ul
              class="
                mt-6
                space-y-4
                text-slate-300
              "
            >
              <li
                v-for="item in job.responsibilities"
                :key="item"
                class="
                  flex
                  items-start
                  gap-3
                "
              >
                <Icon
                  name="heroicons:check-circle"
                  class="
                    text-blue-400
                    mt-1
                    shrink-0
                  "
                />

                <span>
                  {{ item }}
                </span>
              </li>
            </ul>

            <!-- Technologies -->

            <div
              class="
                flex
                flex-wrap
                gap-3
                mt-8
              "
            >
              <span
                v-for="tech in job.technologies"
                :key="tech"
                class="
                  rounded-full
                  bg-blue-600/20
                  text-blue-300
                  px-4
                  py-2
                  text-sm
                "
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