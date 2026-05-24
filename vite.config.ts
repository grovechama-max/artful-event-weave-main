import { defineConfig } from "vite";
import tanstackStart from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import cloudflare from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    tanstackStart(),
    tailwindcss(),
    tsconfigPaths(),
    cloudflare({ vite: true }),
  ],
  tanstackStart: {
    server: { entry: "server" },
  },
});
