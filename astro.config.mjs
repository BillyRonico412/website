// @ts-check

import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Supreme",
			cssVariable: "--font-supreme",
			options: {
				variants: [
					{
						weight: 300,
						style: "normal",
						src: ["./src/assets/fonts/supreme-light.ttf"],
					},
					{
						weight: 400,
						style: "normal",
						src: ["./src/assets/fonts/supreme.ttf"],
					},
					{
						weight: 500,
						style: "normal",
						src: ["./src/assets/fonts/supreme-medium.ttf"],
					},
					{
						weight: 700,
						style: "normal",
						src: ["./src/assets/fonts/supreme-bold.ttf"],
					},
					{
						weight: 900,
						style: "normal",
						src: ["./src/assets/fonts/supreme-black.ttf"],
					},
				],
			},
		},
	],
});
