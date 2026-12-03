<template>
   <div class="bg-brand-blue row-between items-center p-4" role="banner">
      <div class="library-link">
         <a target="_blank" href="https://library.virginia.edu">
            <UvaLibraryLogo />
         </a>
      </div>
      <div class="site-link">
         <router-link to="/">
            Curio
         </router-link>
      </div>
   </div>

   <div class="text-center p-6">
      <h2 class="p-5">Welcome to Curio, the UVA Library digital object viewer</h2>
      <div class="column gap-4 w-1/2 text-left mx-auto mt-4">
         <div>
            To use this viewer, make a request like the following:
         </div>
         <div class="column gap-2 pl-5">
            <a :href="`${basePath}view/uva-lib:2218948`" target="_blank">
               {{basePath}}view/uva-lib:2218948
            </a>
            <a :href="`${basePath}view/uva-lib:770581?page=10`" target="_blank">
               {{basePath}}view/uva-lib:770581?page=10
            </a>
         </div>
         <div>
            If you need an HTML snippet that can be used to embed the object in another web page, use:
         </div>
         <div class="column gap-2 pl-5">
            <a :href="`${basePath}oembed?url=${basePath}view/uva-lib:2218948&format=json`" target="_blank">
               {{basePath}}oembed?url={{basePath}}oembed?url={{basePath}}view/uva-lib:2218948&format=json
            </a>
            <a :href="`${basePath}oembed?url=${basePath}view/uva-lib:770581?page=10&format=xml`" target="_blank">
               {{basePath}}oembed?url={{basePath}}view/uva-lib:770581?page=10&format=xml
            </a>
         </div>
      </div>
   </div>
</template>

<script setup>
import UvaLibraryLogo from "@/components/UvaLibraryLogo.vue"
import { computed } from 'vue'

const basePath = computed(()=>{
   let url = window.location.href
   return url
})
</script>

<style scoped lang="scss">
div.library-link {
   width: 220px;
}
div.site-link {
   text-align: right;
   font-weight: bold;
   font-size: 1.85em;
   a {
      text-decoration: none;
      color: white !important;
      &:hover {
         text-decoration: underline;
      }
   }
}
</style>
