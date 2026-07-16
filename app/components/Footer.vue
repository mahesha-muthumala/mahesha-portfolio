<script setup lang="ts">
import type {
  Contact,
  SocialLinks
} from "~/types/portfolio";

const {
  name,
  contact,
  socials
} = defineProps<{
  name: string;
  contact: Contact;
  socials: SocialLinks;
}>();

const year = new Date().getFullYear();

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];
</script>

<template>
  <footer
    class="
      border-t
      border-slate-800
      bg-slate-950
      mt-20
      lg:mt-32
    "
  >
    <div
      class="
        max-w-7xl
        mx-auto
        px-4
        md:px-6
        py-16
        lg:py-20
      "
    >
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
        </div>
      </div>

      <!-- Divider -->

      <div
        class="
          border-t
          border-slate-800
          my-12
          lg:my-16
        "
      />

      <!-- Navigation -->

      <div
        class="
          flex
          flex-wrap
          justify-center
          gap-5
          md:gap-8
        "
      >
        <a
          v-for="link in links"
          :key="link.name"
          :href="link.href"
          class="
            text-slate-400
            hover:text-blue-400
            transition
          "
        >
          {{ link.name }}
        </a>
      </div>

      <!-- Divider -->

      <div
        class="
          border-t
          border-slate-800
          my-10
          lg:my-12
        "
      />

      <!-- Bottom -->

      <div
        class="
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-6
          text-center
          md:text-left
        "
      >
        <div>
          <p class="text-slate-500">
            © {{ year }} {{ name }}
          </p>

          <!-- <p
            class="
              text-slate-600
              text-sm
              mt-2
            "
          >
            Crafted with Nuxt 4,
            Vue 3 & Tailwind CSS.
          </p> -->
        </div>

        <a
          href="#home"
          class="
            flex
            items-center
            gap-2
            text-slate-400
            hover:text-blue-400
            transition
          "
        >
          Back to Top

          <Icon
            name="heroicons:arrow-up"
          />
        </a>
      </div>
    </div>
  </footer>
</template>