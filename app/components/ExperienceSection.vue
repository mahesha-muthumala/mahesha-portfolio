<script setup lang="ts">

import type { Experience } from "~/types/portfolio"

interface Props{
experience: Experience[]
}

const props = defineProps<Props>()

</script>

<template>

<section
id="experience"
class="py-24 max-w-5xl mx-auto px-6">

<h2 class="text-4xl font-bold mb-12">

Experience

</h2>

<div
v-for="job in props.experience"
:key="job.title"
class="mb-12">

<h3 class="text-2xl font-semibold">

{{ job.title }}

</h3>

<p class="text-blue-400">

{{ job.company }}

</p>

<p class="text-gray-500">

{{ job.startDate }}

-

{{ job.endDate ?? "Present" }}

</p>

<ul
class="list-disc ml-6 mt-4">

<li

v-for="item in job.responsibilities"

:key="item">

{{ item }}

</li>

</ul>

</div>

</section>

</template>