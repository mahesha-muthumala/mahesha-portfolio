<script setup lang="ts">
import type { Project } from "~/types/portfolio";

const { project } = defineProps<{
    project: Project
}>()
</script>

<template>

<div
class="group rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/70 backdrop-blur hover:border-blue-500 transition-all duration-500 hover:-translate-y-3"
>

<img
:src="project.image"
:alt="project.name"
class="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
/>

<div class="p-8">

<h3 class="text-2xl font-bold">

{{ project.name }}

</h3>

<p
class="mt-4 leading-8 text-slate-300"
>

{{ project.description }}

</p>

<div
class="flex flex-wrap gap-2 mt-6"
>

<span
v-for="tech in project.technologies"
:key="tech"
class="px-4 py-2 rounded-full bg-blue-600/20 text-blue-300 text-sm"
>

{{ tech }}

</span>

</div>

<div
class="flex gap-4 mt-8"
>

<a
v-if="project.github"
:href="project.github"
target="_blank"
class="flex items-center gap-2 hover:text-blue-400"
>

<Icon name="mdi:github"/>

GitHub

</a>

<a
v-if="project.demo"
:href="project.demo"
target="_blank"
class="flex items-center gap-2 hover:text-blue-400"
>

<Icon name="heroicons:globe-alt"/>

Live Demo

</a>

</div>

</div>

</div>

</template>