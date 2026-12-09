'use client'

import { useEffect, useState } from 'react'
import { MicIcon, MenuIcon, CloseIcon } from './icons'
import { INVITE_URL } from '@/lib/site'

const LINKS = [
	{ href: '#features', label: 'Features' },
	{ href: '#panel', label: 'Control panel' },
	{ href: '#how', label: 'How it works' },
	{ href: '#commands', label: 'Commands' },
	{ href: '#reviews', label: 'Reviews' },
	{ href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 10)
		window.addEventListener('scroll', onScroll, { passive: true })
		onScroll()
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	return (
		<header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
			<div className="container nav__inner">
				<a className="brand" href="#top" aria-label="liiz home">
					<span className="brand__mark">
						<MicIcon size={18} />
					</span>
					<span>liiz</span>
				</a>

				<nav className="nav__links">
					{LINKS.map((l) => (
						<a key={l.href} href={l.href}>
							{l.label}
						</a>
					))}
				</nav>

				<a className="btn btn--primary nav__cta" href={INVITE_URL} target="_blank" rel="noopener noreferrer">
					Add to Server
				</a>

				<button
					className="nav__burger"
					aria-label="Toggle menu"
					aria-expanded={open}
					onClick={() => setOpen((v) => !v)}
				>
					{open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
				</button>
			</div>

			{open && (
				<div className="nav__mobile" onClick={() => setOpen(false)}>
					{LINKS.map((l) => (
						<a key={l.href} href={l.href}>
							{l.label}
						</a>
					))}
					<a href={INVITE_URL} target="_blank" rel="noopener noreferrer">Add to Server →</a>
				</div>
			)}
		</header>
	)
}
