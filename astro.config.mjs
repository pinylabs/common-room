// Common Room renders on the server, so the signed-in member and their draft can live in the visitor's session.
// On Cloudflare the session is a KV namespace bound as `SESSION` (see wrangler.jsonc); `astro dev` keeps it in
// Wrangler's local state.
//
// The photos are the site's own copies in src/assets/photos, drawn through astro:assets. `compile` makes WebP at build
// time with Sharp for any page that is prerendered and needs no Images binding on Cloudflare, as the site needed none
// before. A page rendered on the server, as every page here is, serves the copy as it is from the site's own assets,
// which is why each copy is kept at the width its largest place needs. `cloudflare-binding` would resize them on the
// server too, but it needs a Cloudflare Images binding, which Piny's hosting does not give a site today.
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
	output: "server",
	adapter: cloudflare({ imageService: "compile" }),
	session: {
		// A sample sign-in and its drafts are kept for a day.
		ttl: 60 * 60 * 24,
	},
	vite: {
		plugins: [tailwindcss()],
	},
	devToolbar: { enabled: false },
});
