export default {
	async fetch(request, env) {
		const url = new URL(request.url)

		if (url.pathname === '/sitemap.xml') {
			return fetch('https://api.metar.live/sitemap.xml', {
				headers: {
					Accept: request.headers.get('Accept') || 'application/xml',
				},
			})
		}

		return env.ASSETS.fetch(request)
	},
}
