import { expect, test } from 'vite-plus/test'
import { checkNewTracksResponse } from './openai.server'

const track = { trackName: 'track', mid: '0' }

test('throws Error objects for failed responses', () => {
	expect(() =>
		checkNewTracksResponse({
			tracks: [track],
			errorCode: 'code',
			errorDescription: 'request failed',
		})
	).toThrowError(new Error('request failed'))
	expect(() =>
		checkNewTracksResponse({
			tracks: [{ ...track, errorDescription: 'track failed' }],
		})
	).toThrowError(new Error('track failed'))
	expect(() => checkNewTracksResponse({ tracks: [track] }, true)).toThrowError(
		new Error('empty sdp from Calls for session A')
	)
})
