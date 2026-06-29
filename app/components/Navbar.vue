<script setup lang="ts">

const menu = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Contact"
]

</script>

<template>

<nav
class="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50">

<div class="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

<h1 class="text-xl font-bold">
Mahesha
</h1>

<ul class="hidden md:flex gap-8">

<li
v-for="item in menu"
:key="item">

<a
:href="'#'+item.toLowerCase()"
class="hover:text-blue-400 transition">

{{ item }}

</a>

</li>

</ul>

</div>

</nav>

</template>