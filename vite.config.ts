import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src/"),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/].*?(react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: "tanstack-vendor",
              test: /node_modules[\\/].*?@tanstack[\\/]/,
              priority: 25,
            },
            {
              name: "ui-vendor",
              test: /node_modules[\\/].*?(@base-ui|@radix-ui|@floating-ui|lucide-react)[\\/]/,
              priority: 20,
            },
            {
              name: "validation-vendor",
              test: /node_modules[\\/].*?zod[\\/]/,
              priority: 15,
            },
            {
              name: "vendor",
              test: /node_modules/,
              minSize: 20000,
              maxSize: 250000,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
