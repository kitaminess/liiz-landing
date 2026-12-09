import type { Metadata, Viewport } from 'next'
import './globals.css'
import Starfield from '@/components/Starfield'

export const metadata: Metadata = {
	title: 'liiz — Join to Create temporary voice channels',
	description:
		'liiz lets members join one hub channel to instantly create their own private, fully-managed temporary voice channel — with a control panel and automatic cleanup.',
	keywords: ['liiz', 'temp voice', 'join to create', 'liiz bot bot', 'temporary voice channels', 'voice manager'],
	openGraph: {
		title: 'liiz — Join to Create temporary voice channels',
		description:
			'Members join one channel and instantly get a private, fully-managed temporary voice channel. Zero setup for members.',
		type: 'website',
		siteName: 'liiz',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'liiz — Join to Create temporary voice channels',
		description: 'Private, fully-managed temporary voice channels, created on demand.',
	},
	icons: {
		icon: '/favico.png',
	},
}

export const viewport: Viewport = {
	themeColor: '#000000',
	width: 'device-width',
	initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>
				<Starfield />
				{children}
			</body>
		</html>
	)
}
