<script setup lang="ts">

import type { SkillCategory } from "~/types/portfolio"

interface Props{
    skills: SkillCategory[]
}

const props = defineProps<Props>()

</script>

<template>

<section
id="skills"
class="py-24 max-w-6xl mx-auto px-6">

<h2 class="text-4xl font-bold mb-10">

Skills

</h2>

<div
v-for="category in props.skills"
:key="category.category"
class="mb-8">

<h3 class="text-2xl mb-4">

{{ category.category }}

</h3>

<div class="flex flex-wrap gap-3">

<span

v-for="skill in category.items"

:key="skill"

class="bg-slate-800 px-4 py-2 rounded-full">

{{ skill }}

</span>

</div>

</div>

</section>

</template>