import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/Unit-1-Life-Line-Services-Rian-B/",
  server: {
    watch: {
      usePolling: true,
    },
  },
});
