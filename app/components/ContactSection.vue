<script setup lang="ts">

import type { Contact } from "~/types/portfolio"

interface Props{
contact: Contact
}

const props = defineProps<Props>()

</script>

<template>

<section
id="contact"
class="py-24 text-center">

<h2 class="text-4xl font-bold">

Contact

</h2>

<p class="mt-8">

{{ props.contact.email }}

</p>

<p>

{{ props.contact.mobile }}

</p>

</section>

</template>