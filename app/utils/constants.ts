export const ACCESS_AUTHENTICATED_USER_EMAIL_HEADER =
	'Cf-Access-Authenticated-User-Email'

export const SENTRY_DSN =
	// @ts-expect-error -- defined by `wrangler publish --define`
	typeof __SENTRY_DSN__ !== 'undefined' ? __SENTRY_DSN__ : undefined

export const RELEASE: string | undefined =
	// @ts-expect-error -- defined by `wrangler publish --define`
	typeof __RELEASE__ !== 'undefined' ? __RELEASE__ : undefined
