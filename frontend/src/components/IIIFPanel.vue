<template>
   <template v-if="curio.hasAdvisory">
      <div class="fixed w-full h-full bg-gray-950/90 z-10 backdrop-blur-md"></div>
      <div class="advisory">
         <span class="icon"></span>
         <h5 class="font-bold">Content advisory</h5>
         <p>{{  curio.advisory }}</p>
         <button @click="clearAdvisorClicked()">Show content</button>
      </div>
   </template>
   <div id="extra-tools" class="column gap-2 items-start mt-2" style="position: absolute;">
      <UButton icon="i-lucide-download" 
         class="bg-gray-900/60 rounded-xs p-2 border border-gray-600 hover:bg-gray-950/70 focus:outline-offset-0! focus:outline-blue-300 focus:outline-2!"  
         aria-label="download image" @click="downloadImage"/>
      <UButton  v-if="canClipboard"
         class="bg-gray-900/60 rounded-xs p-2 border border-gray-600 hover:bg-gray-950/70 focus:outline-offset-0! focus:outline-blue-300 focus:outline-2!"  
         aria-label="copy iiif manifest" @click="iiifManifestClicked"
      >
         <template #leading><img src="/iiif.svg" style="width: 20px;" role="none"/></template>
      </UButton> 
   </div>
   <div id="tify-viewer" class="h-screen"></div>
</template>

<script setup>
import { useCurioStore } from "@/stores/curio"
import { onMounted, ref, onBeforeUnmount,nextTick } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useClipboard, usePermission, useTimeoutPoll } from '@vueuse/core'
import 'tify'
import 'tify/dist/tify.css'

const canClipboard = usePermission('clipboard-write')
const { copy, copied } = useClipboard()

const curio = useCurioStore()
const route = useRoute()
const router = useRouter()
const toast = useToast()

const tgtDomain = ref("")
const viewer = ref(null)

const clearAdvisorClicked = (() => {
   curio.clearAdvisory()
   var tiffyDiv = document.getElementById("tify-viewer")
   tiffyDiv.removeAttribute("inert")
})

onMounted( async () => {
   // the domain param is the transport and host of the parent window.
   // it is used to post messages from the viewer iFrame to the parent so the URL can be
   // updated to reflect image settings and viewer size.
   tgtDomain.value = route.query.domain

   if (curio.hasAdvisory) {
      var tiffyDiv = document.getElementById("tify-viewer")
      tiffyDiv.setAttribute("inert", true)
   }

   let pages = null
   let zoom = null
   let rotation = null
   let pan = {}
   if (route.query.page) {
      pages = [parseInt(route.query.page,10)]
   }
   if (route.query.zoom) {
      zoom = parseFloat(route.query.zoom)
   }
   if (route.query.rotation) {
      rotation = parseInt(route.query.rotation, 10)
   }
   if (route.query.x) {
      pan.x = parseFloat(route.query.x)
   }
   if (route.query.y) {
      pan.y = parseFloat(route.query.y)
   }

   viewer.value = new Tify({
      manifestUrl: curio.iiifURL,
      optionsResetOnPageChange: [],
      pages: pages,
      zoom: zoom,
      pan: pan,
      rotation: rotation,
      colorMode: 'dark',
   })
   viewer.value.mount('#tify-viewer')
   useTimeoutPoll( changeParam, 1000, { immediate: true } )
   setTimeout( ()=> {
      let extra = document.getElementById("extra-tools")
      let orig = document.getElementsByClassName("tify-media-buttons -controls")[0]
      orig.appendChild(extra)
      extra.style.position="relative"
   }, 1000)

   if ( tgtDomain.value) {
      setTimeout(dimensionsMessage, 500)
   }
})

onBeforeUnmount(()=>{
   if ( viewer.value ) {
      viewer.value.destroy()
   }
})

const dimensionsMessage = (() =>{
   const message = {
      dimensions: {
         height: document.documentElement.scrollHeight + 'px',
         width: document.body.scrollWidth + 'px',
      }
   }
   window.top.postMessage(message, tgtDomain.value)
})

const iiifManifestClicked = (() => {
   copy(curio.iiifURL)
   if (copied) {
      toast.add({
         title: "Copied",
         description: "IIIF URL copied to clipboard.",
      })
   }
})

const changeParam = (() => {
   let opts = viewer.value.options
   let origQ = route.query
   let q = Object.assign({}, origQ)
   delete q.x
   delete q.y
   delete q.zoom
   delete q.rotation
   delete q.page
   if (opts.zoom ) {
      q.zoom = opts.zoom
   }
   if (opts.rotation ) {
      q.rotation = opts.rotation
   }
   if (opts.pan ) {
      q.x = opts.pan.x
      q.y = opts.pan.y
   }
   if ( opts.pages ) {
      q.page = opts.pages[0]
   }

   if (q.zoom != origQ.zoom || q.rotation != origQ.rotation || q.x != origQ.x || q.y != origQ.y || q.page != origQ.page ) {
      router.replace({query: q})

      if ( tgtDomain.value ) {
         let evt = {name: "curio"}
         if ( q.x ) evt.x = q.x
         if ( q.y ) evt.y = q.y
         if ( q.zoom ) evt.zoom = q.zoom
         if ( q.rotation ) evt.rotation = q.rotation
         if ( q.page ) evt.page = q.page
         window.top.postMessage(evt, tgtDomain.value)
      }
   }
})

const downloadImage = (() => {
   let page = 0
   let url = new URL(window.location.href)
   let pageStr = url.searchParams.get("page")
   if (pageStr && pageStr.length > 0) {
      page = parseInt(pageStr, 10)-1
   }
   if (page < 0) page = 0
   let tgtPID =  curio.pagePIDs[page]
   let dlURL = `${curio.rightsURL}/${tgtPID}`
   var link = document.createElement('a')
   link.href = dlURL+"?download=1"
   document.body.appendChild(link)
   link.click()
   document.body.removeChild(link)
})
</script>

<style lang="scss">
@media only screen and (min-width: 768px) {
   .advisory {
      max-width: 390px;
      max-height: 340px;
      border: 1px solid #F3EC45;
      padding: 25px;
   }
}
@media only screen and (max-width: 768px) {
   .advisory {
      width: 90%;
   }
}
.advisory {
   position: absolute;
   top: 50%; left: 50%;
   transform: translate(-50%,-50%);
   opacity: 1;
   background: #2b2b2b;
   border-radius: 10px;
   z-index: 100000;
   text-align: center;
   .icon {
      display: block;
      width: 60px;
      height: 60px;
      background-image: url(/src/assets/eye-slash.svg);
      background-repeat: no-repeat;
      background-position: center center;
      margin: 10px auto 20px auto;
   }
   h5 {
      font-size: 20px;
      margin: 17px 0;
      padding: 0;
      color: white;
   }
   p {
      font-family: "franklin-gothic-urw-medium", arial, sans-serif;
      padding: 0;
      font-size: 17px;
      padding: 0;
      margin: 0 0 17px 0;
      color: white;
   }
   button {
      margin: 5px 0 20px 0;
      border-radius:  5px;
      background-color: #BFE7F7;
      border: 2px solid #007bac;
      padding: 0.5rem 1rem;
      font-size: 17px;
      font-family: "franklin-gothic-urw-medium", arial, sans-serif;
      cursor: pointer ;
      &:hover {
         background-color: #91d8f2;
      }
   }
}

.-controls {
   .-view:nth-child(2) {
      display: none !important;
   }
   .-view:first-of-type {
     button:last-of-type {
         display: none !important;
      }
   }
}
button.tify-dropdown-button {
   width: 100%;
}
</style>