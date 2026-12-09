'use client'

import { useState } from 'react'
import { ChevronIcon } from './icons'

const ITEMS = [
	{
		q: 'What exactly does Mic Up do?',
		a: 'It turns a single “hub” voice channel into a generator. Anyone who joins instantly gets their own private temporary voice channel, with a full control panel dropped inside it.',
	},
	{
		q: 'Do members have to run any commands?',
		a: 'No. Members only ever join the hub channel — the bot creates the channel, moves them in, and posts the control panel automatically. Slash commands are reserved for admins and the server owner.',
	},
	{
		q: 'What permissions does it need?',
		a: 'Manage Channels (to create, edit and delete temporary channels) and basic view/send access so it can post the hub message and the control panel.',
	},
	{
		q: 'Does it work on multiple servers?',
		a: 'Yes. Each server is configured independently with /micup-setup — hub channel, category, default role and an optional log channel are stored per server.',
	},
	{
		q: 'What happens when everyone leaves a channel?',
		a: 'The channel is deleted immediately, so your server never fills up with abandoned rooms. If the owner leaves while others are still inside, ownership is handed over automatically.',
	},
	{
		q: 'Can I see what happened?',
		a: 'Optionally set a log channel in /micup-setup and Mic Up posts an embed for every channel created or deleted and every panel action (lock, rename, limit, whitelist and more).',
	},
]

export default function Faq() {
	const [open, setOpen] = useState<number | null>(0)

	return (
		<div className="faq">
			{ITEMS.map((item, i) => {
				const isOpen = open === i
				return (
					<div key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
						<button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
							{item.q}
							<span className="chev">
								<ChevronIcon size={20} />
							</span>
						</button>
						<div className="faq__a" role="region">
							<p>{item.a}</p>
						</div>
					</div>
				)
			})}
		</div>
	)
}
