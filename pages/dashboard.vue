<script setup>
const view = ref('TaskList')
</script>

<template>
  <button @click="view = 'TaskList'">List</button>
  <button @click="view = 'TaskKanban'">Kanban</button>

  <component :is="view" />
</template>
