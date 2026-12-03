<template>
   <div class="max-w-160 mx-auto column gap-4">
      <div class="column gap-2">
         <h3>{{curio.wslsData.title}}</h3>
         <p>{{curio.wslsData.description}}</p>
      </div>
      <div v-if="curio.wslsData.has_video" class="video-container" >
         <video class="video-js vjs-default-skin vjs-big-play-centered vjs-fluid" controls preload="auto"
            :poster="curio.wslsData.poster_url" data-setup='{"inactivityTimeout": 0}'
            crossorigin="anonymous"
         >
            <source :src="curio.wslsData.video_url" type='video/mp4'>
            <track kind="subtitles"
               :src="curio.wslsData.video_url.replace(/\.[^/.]+$/, '.vtt')"
               label="English" srclang="en"
            />
            <p class="vjs-no-js">
               To view this video please enable JavaScript, and consider upgrading to a web browser that
               <a href="http://videojs.com/html5-video-support/" target="_blank">supports HTML5 video</a>
            </p>
         </video>
         <div class="text-sm text-right mt-1">Duration: {{curio.wslsData.duration}}</div>
      </div>
      <div v-if="curio.wslsData.has_script">
         <h4 class="font-bold border-b mb-4">Anchor Script</h4>
         <div class="row-left gap-4">
            <img :src="curio.wslsData.thumb_url"/>
            <div class="column gap-2">
               <a :href="curio.wslsData.pdf_url" target="_blank">View anchor script PDF in new tab</a>
               <a :href="curio.wslsData.transcript_url" target="_blank">View anchor script transcription in new tab</a>
            </div>
         </div>
      </div>
   </div>
</template>

<script setup>
import { useCurioStore } from "@/stores/curio"

const curio = useCurioStore()
</script>

<style lang="scss">
</style>