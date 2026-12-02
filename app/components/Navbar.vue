<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);

const menu = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];
</script>

<template>
  <nav
    class="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-slate-950/70
      backdrop-blur-lg
      border-b
      border-slate-800
    "
  >
    <div
      class="
        max-w-7xl
        mx-auto
        flex
        justify-between
        items-center
        px-4
        md:px-6
        py-4
      "
    >
      <!-- Logo -->

      <a
        href="#home"
        class="font-bold text-xl"
      >
        Mahesha
      </a>

      <!-- Desktop Menu -->

      <ul class="hidden md:flex gap-8">
        <li
          v-for="item in menu"
          :key="item.name"
        >
          <a
            :href="item.href"
            class="
              relative
              transition
              duration-300
              hover:text-blue-400
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-blue-400
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            {{ item.name }}
          </a>
        </li>
      </ul>

      <!-- Desktop CV -->

      <a
        href="/cv/Mahesha_Muthumala_CV.pdf"
        class="
          hidden
          md:block
          bg-blue-600
          hover:bg-blue-700
          px-5
          py-2
          rounded-lg
          transition
        "
      >
        Download CV
      </a>

      <!-- Mobile Button -->

      <button
        class="md:hidden"
        @click="open = !open"
      >
        <Icon
          :name="open
            ? 'heroicons:x-mark'
            : 'heroicons:bars-3'"
          size="30"
        />
      </button>
    </div>

    <!-- Mobile Menu -->

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-3"
    >
      <div
        v-if="open"
        class="
          md:hidden
          bg-slate-950/95
          backdrop-blur-xl
          border-t
          border-slate-800
          px-4
          pb-6
        "
      >
        <a
          v-for="item in menu"
          :key="item.name"
          :href="item.href"
          class="
            block
            text-center
            py-4
            text-lg
            hover:text-blue-400
            transition
          "
          @click="open = false"
        >
          {{ item.name }}
        </a>

        <a
          href="/cv/Mahesha_Muthumala_CV.pdf"
          class="
            block
            mt-4
            text-center
            bg-blue-600
            hover:bg-blue-700
            rounded-xl
            py-3
            transition
          "
          @click="open = false"
        >
          Download CV
        </a>
      </div>
    </Transition>
  </nav>
</template>