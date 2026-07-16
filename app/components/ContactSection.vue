<script setup lang="ts">
import type { Contact } from "~/types/portfolio"

const { contact } = defineProps<{
  contact: Contact
}>()
</script>

<template>
  <section
    id="contact"
    class="py-20 lg:py-32"
  >
    <div
      class="max-w-5xl mx-auto px-4 md:px-6 text-center"
    >
      <!-- Heading -->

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
        CONTACT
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
        Let's Work Together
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
        I'm always interested in discussing software
        engineering opportunities, cloud technologies,
        workflow automation and exciting projects.
      </p>

      <!-- Cards -->

      <div
        class="
          grid
          md:grid-cols-2
          gap-6
          mt-16
        "
      >
        <!-- Email -->

        <a
          :href="`mailto:${contact.email}`"
          class="
            rounded-3xl
            border
            border-slate-800
            bg-slate-900/60
            backdrop-blur
            p-8
            hover:border-blue-500
            hover:-translate-y-2
            transition-all
            duration-300
          "
        >
          <div
            class="
              flex
              justify-center
              mb-6
            "
          >
            <div
              class="
                w-16
                h-16
                rounded-2xl
                bg-blue-600/20
                flex
                items-center
                justify-center
              "
            >
              <Icon
                name="heroicons:envelope"
                size="30"
                class="text-blue-400"
              />
            </div>
          </div>

          <h3
            class="text-2xl font-bold"
          >
            Email
          </h3>

          <p
            class="
              mt-4
              text-slate-300
              break-all
            "
          >
            {{ contact.email }}
          </p>
        </a>

        <!-- Phone -->

        <a
          :href="`tel:${contact.mobile}`"
          class="
            rounded-3xl
            border
            border-slate-800
            bg-slate-900/60
            backdrop-blur
            p-8
            hover:border-blue-500
            hover:-translate-y-2
            transition-all
            duration-300
          "
        >
          <div
            class="
              flex
              justify-center
              mb-6
            "
          >
            <div
              class="
                w-16
                h-16
                rounded-2xl
                bg-blue-600/20
                flex
                items-center
                justify-center
              "
            >
              <Icon
                name="heroicons:phone"
                size="30"
                class="text-blue-400"
              />
            </div>
          </div>

          <h3
            class="text-2xl font-bold"
          >
            Phone
          </h3>

          <p
            class="
              mt-4
              text-slate-300
            "
          >
            {{ contact.mobile }}
          </p>
        </a>
      </div>
    </div>
  </section>
</template>