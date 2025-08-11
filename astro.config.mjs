// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import mermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
  integrations: [
    mermaid({
      theme: 'forest',
      autoTheme: true
    }),
    starlight({
      title: "Bustrax Docs",
      customCss: ['./src/styles/custom.css'],
      locales: {
            root: {
              label: 'Español', // Label for the language picker (if enabled)
              lang: 'es', // BCP-47 language tag
            },
          },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/CorporacionLIPU/bustrax_applicacion_movil_1_0",
        },
      ],
      sidebar: [
        {
          label: "Inicio",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "¿Que es Bustraxion?", slug: "start/what-it-is" },
            { label: "Perfiles", slug: "start/profiles" },
          ],
        },
        {
          label: "App",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Informacion", slug: "app/introduction" },
            { label: "Estructura", slug: "app/structure" },
            { label: "API", slug: "app/api-integration" },
            { label: "Components - Layouts", slug: "app/components-layouts" },
            { label: "Testing - Configuracion", slug: "app/testing-configuration" },
          ],
        },
        {
          label: "Guides",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Example Guide", slug: "guides/example" },
          ],
        },
        {
          label: "Reference",
          autogenerate: { directory: "reference" },
        },
      ],
    }),
  ],
});
