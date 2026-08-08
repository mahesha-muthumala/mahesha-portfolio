<script setup lang="ts">
import type { About } from "~/types/portfolio";

const { about } = defineProps<{
    about: About
}>()
</script>

<template>

<section
id="about"
class="py-20 lg:py-24"
>

<div class="max-w-7xl mx-auto px-6">

<p
class="uppercase tracking-[6px] text-blue-400 font-semibold"
>
ABOUT
</p>

<h2
class="
    text-3xl
    md:text-4xl
    lg:text-5xl
    font-bold
    mt-4
"
>
{{ about.heading }}
</h2>

<div
class="
    grid
    grid-cols-1
    lg:grid-cols-2
    gap-12
    lg:gap-20
    mt-16
  "
>

<div>

<p
class="leading-9 text-slate-300 text-lg"
>
{{ about.description }}
</p>

</div>

<div
class="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-3
    gap-6
  "
>

<div
v-for="stat in about.stats"
:key="stat.label"
class="
    rounded-2xl
    bg-slate-900
    border border-slate-800
    p-8
    text-center
    hover:border-blue-500
    transition
    min-h-[220px]
    flex
    flex-col
    justify-center
"
>

<h3
class="
    text-4xl
    md:text-5xl
    font-black
    text-blue-400
"
>
{{ stat.value }}
</h3>

<p
class="
    mt-4
    text-slate-400
    text-lg
"
>
{{ stat.label }}
</p>

</div>

</div>

</div>

</div>

</section>

</template>