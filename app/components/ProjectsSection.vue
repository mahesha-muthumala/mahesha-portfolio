<script setup lang="ts">

import type { Project } from "~/types/portfolio"

interface Props{
projects: Project[]
}

const props = defineProps<Props>()

</script>

<template>

<section
id="projects"
class="py-24 max-w-6xl mx-auto px-6">

<h2 class="text-4xl font-bold mb-12">

Projects

</h2>

<div
class="grid md:grid-cols-2 gap-8">

<div

v-for="project in props.projects"

:key="project.name"

class="bg-slate-900 rounded-xl p-6">

<h3
class="text-2xl font-semibold">

{{ project.name }}

</h3>

<p class="mt-4 text-gray-300">

{{ project.description }}

</p>

<div
class="flex flex-wrap gap-2 mt-6">

<span

v-for="tech in project.technologies"

:key="tech"

class="bg-blue-900 px-3 py-1 rounded-full text-sm">

{{ tech }}

</span>

</div>

</div>

</div>

</section>

</template>