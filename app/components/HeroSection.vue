<script setup lang="ts">

import type { Hero } from "~/types/portfolio";

interface Props{
    hero: Hero
}

const props = defineProps<Props>()

</script>

<template>

<section
id="home"
class="min-h-screen flex flex-col items-center justify-center text-center px-6">

<img
:src="props.hero.profileImage"
class="w-44 h-44 rounded-full object-cover border-4 border-blue-500 shadow-xl"
/>

<h1
class="text-6xl font-bold mt-8">

{{ props.hero.name }}

</h1>

<h2
class="text-3xl text-blue-400 mt-4">

{{ props.hero.title }}

</h2>

<p
class="max-w-3xl mt-8 text-gray-300 leading-8">

{{ props.hero.summary }}

</p>

<div
class="flex gap-5 mt-10">

<a
:href="props.hero.resume"
target="_blank"
class="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">

Download CV

</a>

<a
:href="props.hero.socials.linkedin"
target="_blank"
class="border px-6 py-3 rounded-lg">

LinkedIn

</a>

<a
:href="props.hero.socials.github"
target="_blank"
class="border px-6 py-3 rounded-lg">

GitHub

</a>

</div>

</section>

</template>