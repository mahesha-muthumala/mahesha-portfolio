<script setup lang="ts">
import type { Contact, SocialLinks } from "~/types/portfolio"

const { contact } = defineProps<{
  name: string;
  contact: Contact;
  socials: SocialLinks;
}>()
</script>

<template>
  <section
    id="contact"
    class="py-20 lg:py-24"
  >
    <div
      class="
        border-t
        border-slate-800
        my-8
        lg:my-12
      "
    />
    <!-- CTA -->

      <div class="text-center">
        <!-- Logo -->

        <a
          href="#home"
          class="
            inline-block
            text-2xl
            font-bold
            bg-gradient-to-r
            from-blue-400
            to-cyan-300
            bg-clip-text
            text-transparent
          "
        >
          {{ name }}
        </a>

        <h2
          class="
            text-3xl
            md:text-4xl
            font-bold
            mt-6
          "
        >
          Let's Build Something Great Together
        </h2>

        <p
          class="
            text-slate-400
            max-w-2xl
            mx-auto
            mt-6
            leading-8
          "
        >
          I'm always interested in discussing enterprise software, workflow automation, full-stack development, cloud technologies, and opportunities to contribute to innovative teams and products.
        </p>

        <!-- CTA Buttons -->

        <div
          class="
            flex
            flex-col
            sm:flex-row
            justify-center
            gap-4
            mt-10
          "
        >
          <a
            :href="`mailto:${contact.email}`"
            class="
              flex
              items-center
              justify-center
              gap-2
              w-full
              sm:w-auto
              bg-blue-600
              hover:bg-blue-700
              px-6
              py-3
              rounded-xl
              transition
              hover:-translate-y-1
            "
          >
            <Icon
              name="heroicons:envelope"
            />

            Email Me
          </a>

          <a
            :href="socials.linkedin"
            target="_blank"
            class="
              flex
              items-center
              justify-center
              gap-2
              w-full
              sm:w-auto
              border
              border-slate-700
              px-6
              py-3
              rounded-xl
              hover:bg-slate-800
              transition
              hover:-translate-y-1
            "
          >
            <Icon
              name="mdi:linkedin"
            />

            LinkedIn
          </a>

          <a
            v-if="socials.github"
            :href="socials.github"
            target="_blank"
            class="
              flex
              items-center
              justify-center
              gap-2
              w-full
              sm:w-auto
              border
              border-slate-700
              px-6
              py-3
              rounded-xl
              hover:bg-slate-800
              transition
              hover:-translate-y-1
            "
          >
            <Icon
              name="mdi:github"
            />

            GitHub
          </a>
          <a
            v-if="socials.medium"
            :href="socials.medium"
            target="_blank"
            class="
              flex
              items-center
              justify-center
              gap-2
              w-full
              sm:w-auto
              border
              border-slate-700
              px-6
              py-3
              rounded-xl
              hover:bg-slate-800
              transition
              hover:-translate-y-1
            "
          >
            <Icon
              name="mdi:medium"
            />

            Medium
          </a>
        </div>
      </div>
  </section>
</template>