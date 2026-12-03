<template>
   <div v-if="props.overlay" class="fixed inset-0 bg-black/30 z-50">
      <div class="bg-white mt-[10%]! mx-auto! w-fit px-20 py-5 column items-center gap-4 ring rounded-lg shadow-xl">
         <div class="text-xl text-center" v-if="message" v-html="props.message"></div>
         <UIcon name="i-lucide-loader-circle" class="size-10 animate-spin text-brand-blue-alt"/>
      </div>
   </div>
   <div v-else class="column items-center gap-4 px-8 py-4">
      <div class="text-xl text-center" v-if="message" v-html="props.message"></div>
      <UIcon name="i-lucide-loader-circle" class="size-10 animate-spin text-brand-blue-alt"/>
   </div>
</template>

<script setup>
const props = defineProps({
   message: {
      type: String,
      default: "",
   },
   overlay: {
      type: Boolean,
      default: false,
   },
})
</script>

<style lang="scss" scoped>
</style>
