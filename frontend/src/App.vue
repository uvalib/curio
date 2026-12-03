<template>
   <UApp :toaster="toaster">
      <UMain>
         <router-view/>
      </UMain>
   </UApp>
</template>

<script setup>
const toaster = { duration: 5000, position: "top-center" }
</script>

<style lang="scss">
</style>
