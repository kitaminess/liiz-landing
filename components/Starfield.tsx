'use client'

import { useEffect, useRef } from 'react'

type Star = {
	x: number
	y: number
	r: number
	base: number
	tw: number
	phase: number
	vy: number
	vx: number
}

export default function Starfield() {
	const ref = useRef<HTMLCanvasElement | null>(null)

	useEffect(() => {
		const canvas = ref.current
		if (!canvas) return
		const ctx = canvas.getContext('2d')
		if (!ctx) return

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		let raf = 0
		let stars: Star[] = []
		let w = 0
		let h = 0

		const build = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2)
			w = window.innerWidth
			h = window.innerHeight
			canvas.width = Math.floor(w * dpr)
			canvas.height = Math.floor(h * dpr)
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

			const count = Math.min(520, Math.round((w * h) / 6800))
			stars = Array.from({ length: count }, () => {
				const r = Math.random() * 1.3 + 0.25
				return {
					x: Math.random() * w,
					y: Math.random() * h,
					r,
					base: 0.25 + Math.random() * 0.65,
					tw: 0.4 + Math.random() * 1.4,
					phase: Math.random() * Math.PI * 2,
					vy: 0.015 + Math.random() * 0.13,
					vx: (Math.random() - 0.5) * 0.05,
				}
			})
		}

		const draw = (t: number) => {
			ctx.clearRect(0, 0, w, h)
			for (const s of stars) {
				const a = reduce ? s.base : s.base * (0.55 + 0.45 * Math.sin(t * 0.001 * s.tw + s.phase))
				ctx.globalAlpha = Math.max(0.05, Math.min(1, a))
				ctx.fillStyle = '#ffffff'
				ctx.beginPath()
				ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
				ctx.fill()

				if (!reduce) {
					s.y += s.vy
					s.x += s.vx
					if (s.y > h + 2) {
						s.y = -2
						s.x = Math.random() * w
					}
					if (s.x > w + 2) s.x = -2
					if (s.x < -2) s.x = w + 2
				}
			}
			ctx.globalAlpha = 1
			raf = requestAnimationFrame(draw)
		}

		build()
		raf = requestAnimationFrame(draw)

		const onResize = () => build()
		window.addEventListener('resize', onResize)
		return () => {
			cancelAnimationFrame(raf)
			window.removeEventListener('resize', onResize)
		}
	}, [])

	return <canvas ref={ref} className="starfield" aria-hidden="true" />
}
