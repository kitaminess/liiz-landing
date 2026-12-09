import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function base({ size = 20, ...props }: IconProps) {
	return {
		width: size,
		height: size,
		viewBox: '0 0 24 24',
		fill: 'none',
		stroke: 'currentColor',
		strokeWidth: 1.8,
		strokeLinecap: 'round' as const,
		strokeLinejoin: 'round' as const,
		...props,
	}
}

export function MicIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<rect x="9" y="2.5" width="6" height="11" rx="3" />
			<path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
			<path d="M12 17.5V21M8.5 21h7" />
		</svg>
	)
}

export function BoltIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M13 2 4.5 13.5H11l-1 8.5L19 10.5h-6.5L13 2Z" />
		</svg>
	)
}

export function LockIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
			<path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
		</svg>
	)
}

export function UsersIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<circle cx="9" cy="8" r="3.2" />
			<path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
			<path d="M16.5 5.2a3.2 3.2 0 0 1 0 6.1M18 20a5.5 5.5 0 0 0-2.4-4.5" />
		</svg>
	)
}

export function ShieldIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M12 2.5 4.5 5.5v6c0 4.5 3 8 7.5 10 4.5-2 7.5-5.5 7.5-10v-6L12 2.5Z" />
			<path d="m9 12 2 2 4-4.5" />
		</svg>
	)
}

export function ClockIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7.5V12l3 2" />
		</svg>
	)
}

export function SparkIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
			<path d="M12 8.5 13.4 11 16 12l-2.6 1L12 15.5 10.6 13 8 12l2.6-1L12 8.5Z" />
		</svg>
	)
}

export function SettingsIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<circle cx="12" cy="12" r="3" />
			<path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4 15a2 2 0 0 1 0-4 1.7 1.7 0 0 0 1.1-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10.8 4V4a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 17.7 5l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 0 1 0 4Z" />
		</svg>
	)
}

export function TrashIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M4 7h16M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2" />
			<path d="M6 7l1 12.5A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5L18 7" />
		</svg>
	)
}

export function CheckIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="m5 12.5 4.5 4.5L19 7" />
		</svg>
	)
}

export function ChevronIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="m6 9 6 6 6-6" />
		</svg>
	)
}

export function ArrowIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M5 12h14M13 6l6 6-6 6" />
		</svg>
	)
}

export function CrownIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M4 8l4 4 4-7 4 7 4-4v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8Z" />
		</svg>
	)
}

export function MenuIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M4 7h16M4 12h16M4 17h16" />
		</svg>
	)
}

export function CloseIcon(p: IconProps) {
	return (
		<svg {...base(p)}>
			<path d="M6 6l12 12M18 6 6 18" />
		</svg>
	)
}
