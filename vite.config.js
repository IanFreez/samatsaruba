import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import svgr from "vite-plugin-svgr"

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), svgr()],

  server: {
    host: "dev.samatsaruba",
    port: 5173,
    proxy: {
      "/acc": {
        target: "https://ianono.my.id",
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
