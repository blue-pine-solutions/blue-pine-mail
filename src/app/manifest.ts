import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Blue Pine Solutions Mail",
		short_name: "Blue Pine Mail",
		description: "Email, anywhere.",
		id: "/",
		scope: "/",
		start_url: "/",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#f6f8fc",
		icons: [
			{ src: "/brand/blue-pine-mail-logo.png", sizes: "192x192", type: "image/png" },
			{ src: "/icon-512.png", sizes: "512x512", type: "image/png" },
			{ src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
		],
	};
}
