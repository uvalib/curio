<template>
   <div class="w-full h-screen">
      <WaitSpinner v-if="curio.working" :overlay="true" message="Loading viewer..." />
      <template v-else>
         <template v-if="curio.viewType=='iiif'">
            <IIIFPanel />
            
         </template>
         <WSLSPanel  v-else-if="curio.viewType=='wsls'"/>
         <h2 v-else class="text-center mt-20">Sorry, but the resource you requested could not be found.</h2>
      </template>
   </div>
</template>

<script setup>
import { useCurioStore } from "@/stores/curio"
import { onMounted } from "vue"
import WSLSPanel from "@/components/WSLSPanel.vue"
import IIIFPanel from "@/components/IIIFPanel.vue"
import WaitSpinner from "@/components/WaitSpinner.vue"
import { useRoute } from "vue-router"

const curio = useCurioStore()
const route = useRoute()

onMounted( async () => {
   let pid = route.params.pid
   let page = route.query.page
   let unitID = route.query.unit
   if (!page) page = "1"

   await curio.getPIDViewData(pid, page, unitID)
})
</script>

<style lang="scss">
</style>
