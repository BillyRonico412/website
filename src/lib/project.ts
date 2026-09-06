import { z } from "astro/zod"
import { zodTechno } from "@/lib/techno"

export const zodProject = z.object({
	id: z.number(),
	title: z.string(),
	description: z.string(),
	year: z.number(),
	link: z.string(),
	github: z.string().nullable(),
	info: z.string(),
	status: z.enum(["perso", "pro"]),
	techno: z
		.object({
			techno_id: zodTechno,
		})
		.array()
		.transform((arr) => arr.map((item) => item.techno_id)),
})

export type ProjectInterface = z.infer<typeof zodProject>

export const getProjects = async () => {
	const projectsRes = await fetch(
		"https://directus.ronico-billy.fr/items/project?fields=*,techno.techno_id.*",
	)
	const projectsJson = await projectsRes.json()
	const projects = zodProject.array().parse(projectsJson.data)
	return projects
}

export const getProjectById = async (id: string) => {
	const projects = await getProjects()
	return projects.find((project) => String(project.id) === id)
}
