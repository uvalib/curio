import { createApp, markRaw } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import './assets/main.css'


const app = createApp(App)
app.use(router)

// Per some suggestions on vue / pinia git hub issue reports, create and add pinia support LAST
// and use the chained form of the setup. This to avid problems where the vuew dev tools fail to
// include pinia in the tools
app.use(createPinia().use( ({ store }) => {
   store.router = markRaw(router)
}))

// NuxtUI defaulted to LIGHT mode
import ui from '@nuxt/ui/vue-plugin'
import { useColorMode } from '@vueuse/core'
useColorMode().value = 'light'
app.use(ui)

app.mount('#app')
