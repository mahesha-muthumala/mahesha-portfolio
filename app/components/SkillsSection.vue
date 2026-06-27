<template>
  <section class="max-w-6xl mx-auto px-6 py-20">
    <h2 class="text-3xl font-bold mb-8">Skills</h2>

    <div class="grid md:grid-cols-3 gap-4">
      <div
        v-for="skill in skills"
        :key="skill"
        class="bg-slate-900 p-4 rounded-lg"
      >
        {{ skill }}
      </div>
    </div>
  </section>
</template>

<script setup>
const skills = [
  'JavaScript',
  'Node.js',
  'Vue.js',
  'Nuxt.js',
  'XML',
  'XSLT',
  'Schematron',
  'Adobe InDesign Scripting',
  'GitHub Actions',
  'Jenkins',
  'CI/CD',
  'Workflow Automation'
]
</script>