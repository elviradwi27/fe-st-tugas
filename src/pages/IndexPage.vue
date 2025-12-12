<template>
  <q-page class="flex flex-center">
    <q-input
    v-model="nama"
    outlined
    label="Masukkan Nama"
    />
  </q-page>
</template>
<script setup>
import { ref } from 'vue';

const nama = ref('')
console.log(nama.value)

</script>
