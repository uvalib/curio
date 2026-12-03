import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

// https://vite.dev/config/
export default defineConfig({
   plugins: [
     vue(),ui({
         ui: {
            button: {
               default: {
                  class: "cursor-pointer"
               },
               slots: {
                  base: "disabled:opacity-40"
               },
               compoundVariants: [
                  {
                     color: "primary",
                     variant: "solid",
                     class: "text-white focus:outline-offset-2",
                  },
                  {
                     color: "secondary",
                     variant: "solid",
                     class: "border text-black border-brand-grey-100 hover:bg-gray-200 focus:outline-offset-2 focus:outline-brand-grey-100",
                  },
                  {
                     color: "error",
                     variant: "solid",
                     class: "text-white focus:outline-offset-2",
                  },
                  {
                     color: "neutral",
                     variant: "outline",
                     class: "hover:bg-brand-blue-alt-300 focus:outline-offset-2 disabled:bg-brand-grey-200 disabled:text-brand-grey",
                  },
                  {
                     color: "neutral",
                     variant: "ghost",
                     class: "hover:bg-brand-blue-alt-300 focus:outline-offset-2 focus:outline-brand-grey-100 disabled:bg-brand-grey-200 disabled:text-brand-grey",
                  },
               ],
            },
            toast: {
               slots: {
                  progress: 'bottom-1',
                  close: 'rounded-full'
               },
               variants: {
                  color: {
                     primary: {
                        root: 'bg-brand-blue-alt-400',
                        icon: 'text-black',
                        title: 'text-black font-semibold font-size-1.5',
                        description: 'text-black',   
                        close: 'text-black hover:text-black hover:bg-brand-blue-alt-200'
                     },
                     error: {
                        root: 'bg-brand-red-100',
                        icon: 'text-black',
                        title: 'text-black font-semibold font-size-1.5',
                        description: 'text-black',   
                        close: 'text-black hover:text-black hover:bg-brand-red'
                     }
                  }
               }
            },
         }
      })
   ],
   resolve: {
      alias: {
         '@': fileURLToPath(new URL('./src', import.meta.url))
      },
   },
   server: { // this is used in dev mode only
      port: 8080,
      proxy: {
         '/api': {
            target: process.env.CURIO_SRV, // export CURIO_SRV=http://localhost:8185
            changeOrigin: true,
            logLevel: 'debug'
          },
          '/oembed': {
            target: process.env.CURIO_SRV,
            changeOrigin: true,
            logLevel: 'debug'
          },
          '/healthcheck': {
            target: process.env.CURIO_SRV,
            changeOrigin: true,
            logLevel: 'debug'
          },
          '/version': {
            target: process.env.CURIO_SRV,
            changeOrigin: true,
            logLevel: 'debug'
          },
      }
   },
   css: {
      preprocessorOptions: {
         scss: {
            api: "modern-compiler"
         },
      }
   },
})

