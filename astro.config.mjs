import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.serruriertoulouse.fr",
  // Astro 7 passe par défaut à compressHTML: "jsx", qui retire des espaces entre éléments inline ; on garde le rendu d'Astro 6
  compressHTML: true,
  vite: {
    resolve: {
      tsconfigPaths: true,
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    plugins: [tailwindcss()],
  },
});
