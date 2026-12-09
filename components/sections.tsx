import Reveal from './Reveal'
import { INVITE_URL } from '@/lib/site'
import {
	MicIcon, LockIcon, ShieldIcon, SettingsIcon, TrashIcon,
	CrownIcon, CheckIcon, ArrowIcon, SparkIcon, UsersIcon,
} from './icons'

/* ------------------------------------------------------------------ HERO */
export function Hero() {
	return (
		<section className="hero" id="top">
			<div className="container">
				<div className="hero__grid">
					<div>
						<h1>
							Your community, <br />
							<span className="gradient-text">your own voice.</span>
						</h1>
						<p className="hero__sub">
							Members join one hub channel and instantly get a private, fully-managed voice channel —
							with a control panel built in and automatic cleanup the moment it&apos;s empty.
						</p>
						<div className="hero__cta">
							<a className="btn btn--primary btn--lg" href={INVITE_URL} target="_blank" rel="noopener noreferrer">
								Add to community <ArrowIcon size={18} />
							</a>
							<a className="btn btn--ghost btn--lg" href="#how">
								See how it works
							</a>
						</div>
						<div className="hero__meta">
							<span><CheckIcon size={16} /> One channel to create</span>
							<span><CheckIcon size={16} /> Private by default</span>
							<span><CheckIcon size={16} /> Zero commands for members</span>
						</div>
					</div>

					<div className="hero__visual">
						<div className="hero__glow" />
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dark%20futuristic%20voice%20chat%20app%20interface%2C%20glowing%20violet%20and%20purple%20audio%20waveform%2C%20abstract%20connected%20nodes%2C%20deep%20purple%20black%20background%2C%20cinematic%2C%20high%20detail&image_size=landscape_16_9"
							alt="Mic Up voice interface"
							width={640}
							height={360}
						/>
						<div className="mock" aria-hidden="true">
							<div className="mock__title">Control panel</div>
							<div className="mock__row"><span className="ico"><LockIcon size={16} /></span> Lock channel</div>
							<div className="mock__row"><span className="ico"><TrashIcon size={16} /></span> Delete channel</div>
							<div className="mock__row"><span className="ico"><CrownIcon size={16} /></span> Change owner</div>
						</div>
					</div>
				</div>

				<div className="stats">
					<div><b>1</b><span>Join-to-create channel</span></div>
					<div><b>∞</b><span>Temp channels at once</span></div>
					<div><b>0s</b><span>Cleanup delay when empty</span></div>
					<div><b>10+</b><span>Controls per channel</span></div>
				</div>
			</div>
		</section>
	)
}

/* --------------------------------------------------------------- FEATURES */
const FEATURES = [
	{ icon: <MicIcon size={22} />, title: 'Join to Create', body: 'Join the hub and a personal channel appears instantly — you are moved in and others are invited automatically.' },
	{ icon: <SettingsIcon size={22} />, title: 'Full Control Panel', body: 'Lock, hide, mute, set a limit, rename, whitelist, ban, kick, transfer ownership or delete — from one panel.' },
	{ icon: <TrashIcon size={22} />, title: 'Instant Cleanup', body: 'When the last person leaves, the channel is deleted right away, so your server never fills up with dead rooms.' },
	{ icon: <LockIcon size={22} />, title: 'Private by Default', body: 'Temporary channels start private, with the owner in control of who can see and join.' },
	{ icon: <CrownIcon size={22} />, title: 'Auto Ownership Handoff', body: 'Owner leaves but others remain? Ownership is passed on so the room always has someone in charge.' },
	{ icon: <ShieldIcon size={22} />, title: 'Event Logging', body: 'Optional per-server log channel records every channel created or deleted and every panel action.' },
]

export function Features() {
	return (
		<section className="section" id="features">
			<div className="container">
				<Reveal className="section-head">
					<span className="eyebrow">Features</span>
					<h2>Everything a temp channel needs</h2>
					<p>A control panel drops straight into every new channel — the owner runs the show, the bot handles the rest.</p>
				</Reveal>

				<div className="grid grid--3">
					{FEATURES.map((f, i) => (
						<Reveal as="article" className="card" key={f.title} delay={(i % 3) * 90}>
							<div className="card__icon">{f.icon}</div>
							<h3>{f.title}</h3>
							<p>{f.body}</p>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	)
}

/* --------------------------------------------------------------- SHOWCASE */
const SHOWCASE_POINTS = [
	'Lock or hide the room in one tap',
	'Set a user limit and mute everyone',
	'Rename the channel on the fly',
	'Whitelist, ban or kick members and roles',
	'Hand the room to a new owner',
	'Delete instantly — or on an empty timer',
]

const PANEL_BUTTONS = [
	{ icon: <LockIcon size={15} />, label: 'Lock' },
	{ icon: <SettingsIcon size={15} />, label: 'Limit' },
	{ icon: <UsersIcon size={15} />, label: 'Whitelist' },
	{ icon: <CrownIcon size={15} />, label: 'Owner' },
	{ icon: <ShieldIcon size={15} />, label: 'Ban' },
	{ icon: <TrashIcon size={15} />, label: 'Delete' },
]

export function Showcase() {
	return (
		<section className="section section--soft" id="panel">
			<div className="container">
				<div className="showcase">
					<Reveal>
						<span className="eyebrow">The control panel</span>
						<h2>Every room, fully in control</h2>
						<p>
							Each temporary channel ships with a control panel pinned inside it. The owner manages the
							whole room — no commands, no server admin required.
						</p>
						<ul>
							{SHOWCASE_POINTS.map((p) => (
								<li key={p}><CheckIcon size={16} /> {p}</li>
							))}
						</ul>
						<a className="btn btn--primary" href={INVITE_URL} target="_blank" rel="noopener noreferrer">
							<SparkIcon size={18} /> Add to community
						</a>
					</Reveal>

					<Reveal className="panel" delay={120}>
						<div className="panel__head" aria-hidden="true">
							<span className="panel__dot" />
							<span className="panel__name">Control Panel</span>
							<span className="panel__tag">Owner</span>
						</div>
						<div className="panel__grid" aria-hidden="true">
							{PANEL_BUTTONS.map((b) => (
								<span className="panel__btn" key={b.label}>
									{b.icon}
									{b.label}
								</span>
							))}
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	)
}

/* ------------------------------------------------------------ HOW IT WORKS */
const STEPS = [
	{ no: '1', title: 'Add the bot', body: <>Invite Mic Up and give it <em>Manage Channels</em>. Slash commands are limited to admins &amp; the server owner.</> },
	{ no: '2', title: 'Run /micup-setup', body: <>Pick your hub voice channel, category, default role and an optional log channel — configured per server.</> },
	{ no: '3', title: 'Members just join', body: <>Anyone joining the hub gets their own channel and control panel. No commands needed from them, ever.</> },
]

export function HowItWorks() {
	return (
		<section className="section section--soft" id="how">
			<div className="container">
				<Reveal className="section-head">
					<span className="eyebrow">How it works</span>
					<h2>Live in three steps</h2>
					<p>Set it up once; after that it stays out of your way.</p>
				</Reveal>

				<div className="steps">
					{STEPS.map((s, i) => (
						<Reveal className="step" key={s.no} delay={i * 110}>
							<span className="step__no">{s.no}</span>
							<h3>{s.title}</h3>
							<p>{s.body}</p>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	)
}

/* --------------------------------------------------------------- COMMANDS */
const COMMANDS = [
	{ name: '/micup-setup', desc: 'Configure the hub, category, default role and log channel for this server.', admin: true },
	{ name: '/micup-hub', desc: 'Post the “Join to Create” message in the chosen channel.', admin: true },
	{ name: '/micup-panel', desc: 'Post a standalone control panel anywhere — any owner can control their own channel.', admin: true },
	{ name: '/micup', desc: 'Show the control panel for your current temporary channel.', admin: true },
	{ name: '/micup-fix', desc: 'Repair the database and clear out leftover temporary channels.', admin: true },
]

export function Commands() {
	return (
		<section className="section" id="commands">
			<div className="container">
				<Reveal className="section-head">
					<span className="eyebrow">Commands</span>
					<h2>Powerful, but out of the way</h2>
					<p>Admin-only slash commands keep things tidy; members never need to type anything.</p>
				</Reveal>

				<div className="cmds">
					{COMMANDS.map((c, i) => (
						<Reveal className="cmd" key={c.name} delay={i * 60}>
							<span className="cmd__name">{c.name}</span>
							<span className="cmd__desc">{c.desc}</span>
							<span className="tag">Admins</span>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	)
}

/* ----------------------------------------------------------- TESTIMONIALS */
const QUOTES = [
	{ text: 'Setup took two minutes. Now our voice chat never has an empty room — it just cleans itself up.', name: 'Nova', role: 'Gaming community owner' },
	{ text: 'Members get their own private room with a control panel. No onboarding, no commands, no confusion.', name: 'Kaan', role: 'Server admin' },
	{ text: 'The log channel is a lifesaver. I can see every channel created and every action taken.', name: 'Mira', role: 'Moderation lead' },
]

export function Testimonials() {
	return (
		<section className="section" id="reviews">
			<div className="container">
				<Reveal className="section-head">
					<span className="eyebrow">Loved by servers</span>
					<h2>Built to feel invisible</h2>
					<p>It just works — members join, rooms appear, and everything cleans up on its own.</p>
				</Reveal>

				<div className="quotes">
					{QUOTES.map((q, i) => (
						<Reveal as="figure" className="quote" key={q.name} delay={i * 100}>
							<div className="quote__stars" aria-hidden="true">★★★★★</div>
							<p>{q.text}</p>
							<figcaption className="quote__who">
								<span className="avatar" aria-hidden="true">{q.name.charAt(0)}</span>
								<span>
									<span className="quote__name">{q.name}</span>
									<br />
									<span className="quote__role">{q.role}</span>
								</span>
							</figcaption>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	)
}

/* --------------------------------------------------------------- CTA/FOOT */
export function Cta() {
	return (
		<section className="section" id="invite">
			<div className="container">
				<Reveal className="cta">
					<span className="eyebrow" style={{ color: '#d8b4fe' }}>Get started</span>
					<h2>Hand members the keys to their own voice</h2>
					<p>Add Mic Up and give every room its own private space — created on demand, cleaned up automatically.</p>
					<a className="btn btn--primary btn--lg" href={INVITE_URL} target="_blank" rel="noopener noreferrer">
						<SparkIcon size={18} /> Add to community
					</a>
				</Reveal>
			</div>
		</section>
	)
}

export function Footer() {
	return (
		<footer className="footer">
			<div className="container footer__grid">
				<span className="brand">
					<span className="brand__mark"><MicIcon size={18} /></span>
					<span>liiz</span>
				</span>
				<span className="footer__note">Join to Create temporary voice channels.</span>
				<span className="footer__spacer" />
				<nav className="footer__links">
					<a href="#features">Features</a>
					<a href="#commands">Commands</a>
					<a href="#faq">FAQ</a>
				</nav>
			</div>
		</footer>
	)
}
