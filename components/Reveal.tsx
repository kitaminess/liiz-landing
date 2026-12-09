'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealProps = {
	children: ReactNode
	className?: string
	delay?: number
	as?: 'div' | 'section' | 'li' | 'article' | 'figure'
}

export default function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
	const ref = useRef<HTMLElement | null>(null)
	const [shown, setShown] = useState(false)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		if (typeof IntersectionObserver === 'undefined') {
			setShown(true)
			return
		}
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setShown(true)
						io.unobserve(entry.target)
					}
				})
			},
			{ threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
		)
		io.observe(el)
		return () => io.disconnect()
	}, [])

	const Tag = as as 'div'
	return (
		<Tag
			ref={ref as React.RefObject<HTMLDivElement>}
			className={`reveal ${shown ? 'is-in' : ''} ${className}`.trim()}
			style={delay ? { transitionDelay: `${delay}ms` } : undefined}
		>
			{children}
		</Tag>
	)
}
