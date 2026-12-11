import { defineCollection } from "astro:content"
import { z } from "astro/zod"
import { docsLoader } from "@astrojs/starlight/loaders"
import { docsSchema } from "@astrojs/starlight/schema"

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Optional logo shown above the page title (see src/components/PageTitle.astro).
        // `reveal3d` opts the page into the WebGL reveal in src/scripts/logo-reveal-3d.mjs.
        logo: z
          .object({ src: z.string(), alt: z.string(), width: z.number(), height: z.number(), reveal3d: z.boolean().optional() })
          .optional(),
      }),
    }),
  }),
}
