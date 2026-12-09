import Navbar from '@/components/Navbar'
import Faq from '@/components/Faq'
import Reveal from '@/components/Reveal'
import { Hero, Features, Showcase, HowItWorks, Commands, Testimonials, Cta, Footer } from '@/components/sections'

export default function Page() {
	return (
		<>
			<Navbar />
			<main>
				<Hero />
				<Features />
				<Showcase />
				<HowItWorks />
				<Commands />

				<section className="section" id="faq">
					<div className="container">
						<Reveal className="section-head">
							<span className="eyebrow">FAQ</span>
							<h2>Questions, answered</h2>
							<p>Everything you need to know before adding Mic Up.</p>
						</Reveal>
						<Faq />
					</div>
				</section>

				<Testimonials />
				<Cta />
			</main>
			<Footer />
		</>
	)
}
