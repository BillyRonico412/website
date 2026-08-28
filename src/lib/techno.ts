import { z } from "astro/zod"

export const zodTechno = z.object({
	id: z.number(),
	title: z.string(),
	url: z.string(),
})

export type TechnoInterface = z.infer<typeof zodTechno>
