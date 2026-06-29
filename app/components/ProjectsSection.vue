<script setup lang="ts">
import type { Project } from "~/types/portfolio";

const { projects } = defineProps<{
    projects: Project[]
}>()
</script>

<template>

<section
id="projects"
class="py-32"
>

<div class="max-w-7xl mx-auto px-6">

<p
class="uppercase tracking-[6px] text-blue-400 font-semibold"
>

PROJECTS

</p>

<h2
class="text-5xl font-bold mt-4"
>

Things I've Built

</h2>

<p
class="text-slate-400 mt-6 max-w-2xl"
>

A collection of personal projects and enterprise solutions that demonstrate my experience in frontend development, workflow automation, and software engineering.

</p>

<div
class="grid lg:grid-cols-2 gap-10 mt-20"
>

<ProjectCard
v-for="project in projects"
:key="project.name"
:project="project"
/>

</div>

</div>

</section>

</template>