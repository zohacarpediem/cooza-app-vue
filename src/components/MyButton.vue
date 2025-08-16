<template>
  <button @click="onClick">Click me</button>
</template>

<script>
export default {
  methods: {
    onClick() { alert('Hello from component') }
  }
}
</script>
