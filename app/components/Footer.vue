<script setup lang="ts">
import type { Contact, SocialLinks } from "~/types/portfolio";

const { name, contact, socials } = defineProps<{
  name: string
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
  <footer class="border-t border-slate-800 bg-slate-950 mt-32">

    <div class="max-w-7xl mx-auto px-6 py-20">

      <!-- CTA -->

      <div class="text-center">

        <h2 class="text-4xl font-bold">
          Let's Build Something Great Together
        </h2>

        <p
          class="text-slate-400 max-w-2xl mx-auto mt-6 leading-8"
        >
          I'm always interested in discussing software engineering,
          workflow automation, and exciting new opportunities.
        </p>

        <div
          class="flex justify-center flex-wrap gap-5 mt-10"
        >

          <a
            :href="`mailto:${contact.email}`"
            class="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl flex items-center gap-2 transition"
          >
            <Icon
              name="heroicons:envelope"
            />

            Email Me
          </a>

          <a
            :href="socials.linkedin"
            target="_blank"
            class="border border-slate-700 px-6 py-3 rounded-xl hover:bg-slate-800 flex items-center gap-2 transition"
          >
            <Icon
              name="mdi:linkedin"
            />

            LinkedIn
          </a>

          <a
            :href="socials.github"
            target="_blank"
            class="border border-slate-700 px-6 py-3 rounded-xl hover:bg-slate-800 flex items-center gap-2 transition"
          >
            <Icon
              name="mdi:github"
            />

            GitHub
          </a>

        </div>

      </div>

      <!-- Divider -->

      <div class="border-t border-slate-800 my-16"></div>

      <!-- Navigation -->

      <div
        class="flex flex-wrap justify-center gap-8"
      >

        <a
          v-for="link in links"
          :key="link.name"
          :href="link.href"
          class="text-slate-400 hover:text-blue-400 transition"
        >
          {{ link.name }}
        </a>

      </div>

      <!-- Divider -->

      <div class="border-t border-slate-800 my-12"></div>

      <!-- Bottom -->

      <div
        class="flex flex-col md:flex-row justify-between items-center gap-6"
      >

        <div>

          <p class="text-slate-500">
            © {{ year }} {{ name }}
          </p>

          <p class="text-slate-600 text-sm mt-2">
            Built with ❤️ using Nuxt 4, Vue 3 & Tailwind CSS
          </p>

        </div>

        <a
          href="#home"
          class="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition"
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