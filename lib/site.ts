// Micup bot install link.
//
// Micup mirrors Discord's OAuth2 dialect, but its scope registry only allows
// `bot` (see https://micup.gg/docs/http-api/oauth2/), so do NOT add
// `applications.commands` — an unrecognised scope is rejected.
//
// The client_id is the bot's application id (the first part of the token,
// base64-decoded). Override the whole URL with NEXT_PUBLIC_MICUP_INVITE_URL.
export const BOT_APP_ID = process.env.NEXT_PUBLIC_MICUP_APP_ID || '1579596620675682304'

// Manage Channels, Manage Roles, Move Members, View Channels, Send Messages,
// Manage Messages, Embed Links, Read Message History.
export const INVITE_PERMISSIONS = process.env.NEXT_PUBLIC_MICUP_PERMISSIONS || '285305872'

export const INVITE_URL =
	process.env.NEXT_PUBLIC_MICUP_INVITE_URL ||
	`https://micup.gg/oauth2/authorize?client_id=${BOT_APP_ID}&scope=bot&permissions=${INVITE_PERMISSIONS}`
