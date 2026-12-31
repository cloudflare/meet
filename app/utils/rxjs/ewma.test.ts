import { Subject } from 'rxjs'
import { expect, test } from 'vite-plus/test'
import { ewma } from './ewma'

test('unsubscribes from the source', () => {
	const source = new Subject<number>()
	const subscription = source.pipe(ewma(1000)).subscribe()
	expect(source.observed).toBe(true)
	subscription.unsubscribe()
	expect(source.observed).toBe(false)
})

test('forwards errors and completion', () => {
	const failed = new Subject<number>()
	const errors: unknown[] = []
	failed.pipe(ewma(1000)).subscribe({ error: (error) => errors.push(error) })
	failed.error('failed')
	expect(errors).toEqual(['failed'])

	const done = new Subject<number>()
	let completed = false
	done.pipe(ewma(1000)).subscribe({ complete: () => (completed = true) })
	done.complete()
	expect(completed).toBe(true)
})
