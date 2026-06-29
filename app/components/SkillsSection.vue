<script setup lang="ts">
import type { SkillCategory } from "~/types/portfolio";

const { skills } = defineProps<{
    skills: SkillCategory[]
}>()
</script>

<template>

<section
id="skills"
class="py-32"
>

<div class="max-w-7xl mx-auto px-6">

<p
class="uppercase tracking-[6px] text-blue-400 font-semibold"
>
SKILLS
</p>

<h2
class="text-5xl font-bold mt-4"
>
Technologies I Work With
</h2>

<div
class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
>

<div
v-for="category in skills"
:key="category.category"
class="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur p-8 hover:-translate-y-2 hover:border-blue-500 transition-all duration-300"
>

<h3
class="text-2xl font-bold mb-8"
>
{{ category.category }}
</h3>

<div
class="flex flex-wrap gap-3"
>

<span
v-for="item in category.items"
:key="item"
class="px-4 py-2 rounded-full bg-slate-800 hover:bg-blue-600 transition"
>
{{ item }}
</span>

</div>

</div>

</div>

</div>

</section>

</template>