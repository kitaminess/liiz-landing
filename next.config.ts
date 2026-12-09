import type { NextConfig } from 'next'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
	reactStrictMode: true,
	// Keep the app self-contained even though the bot repo also has a lockfile.
	outputFileTracingRoot: dirname,
	images: {
		remotePatterns: [{ protocol: 'https', hostname: 'coresg-normal.trae.ai' }],
	},
}

export default nextConfig
