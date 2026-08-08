<script setup lang="ts">

const {
  name
} = defineProps<{
  name: string;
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
      lg:mt-12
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