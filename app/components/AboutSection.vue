<script setup lang="ts">

import type { About } from "~/types/portfolio"

interface Props{
    about: About
}

const props = defineProps<Props>()

</script>

<template>

<section
id="about"
class="py-24 max-w-5xl mx-auto px-6">

<h2 class="text-4xl font-bold mb-10">

About Me

</h2>

<p
class="leading-8 text-gray-300">

{{ props.about.description }}

</p>

</section>

</template>