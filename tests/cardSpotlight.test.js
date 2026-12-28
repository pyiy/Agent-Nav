import test from 'node:test'
import assert from 'node:assert/strict'
import { createCardSpotlightController } from '../src/utils/cardSpotlight.js'

function setup() {
  const frames = new Map()
  let id = 0
  let reducedMotion = false
  const controller = createCardSpotlightController({
    requestFrame: (callback) => frames.set(++id, callback) && id,
    cancelFrame: (frame) => frames.delete(frame),
    prefersReducedMotion: () => reducedMotion,
  })
  return {
    ...controller,
    frames,
    reduceMotion: () => { reducedMotion = true },
    flush: () => {
      for (const [frame, callback] of frames) {
        frames.delete(frame)
        callback()
      }
    },
  }
}

function gridCard(left = 10, top = 20) {
  const style = new Map()
  const classes = new Set()
  const card = {
    style: { setProperty: (...args) => style.set(...args), removeProperty: (name) => style.delete(name) },
    classList: { add: (name) => classes.add(name), remove: (name) => classes.delete(name) },
    matches: (selector) => selector === '[data-card-spotlight]',
    getBoundingClientRect: () => ({ left, top }),
  }
  return { style, classes, closest: (selector) => card.matches(selector) ? card : null }
}

const mouseAt = (target, clientX = 40, clientY = 50) => ({ pointerType: 'mouse', target, clientX, clientY })

test('spotlight coalesces delegated mouse moves and uses the latest card-relative point', () => {
  const { handlePointerMove, flush, frames } = setup()
  const first = gridCard()
  const second = gridCard(25, 30)

  handlePointerMove(mouseAt(first))
  handlePointerMove(mouseAt(second, 45, 59))

  assert.equal(first.style.size, 0)
  assert.equal(second.style.size, 0)
  assert.equal(frames.size, 1)
  flush()
  assert.equal(first.style.size, 0)
  assert.deepEqual([...second.style], [['--spot-x', '20px'], ['--spot-y', '29px']])
  assert.ok(second.classes.has('is-pointer-active'))
})

test('spotlight clears the previous card on switching cards and on moving to a gap or list row', () => {
  const { handlePointerMove, flush, frames } = setup()
  const first = gridCard()
  const second = gridCard()

  handlePointerMove(mouseAt(first))
  flush()
  handlePointerMove(mouseAt(second))
  flush()
  assert.equal(first.style.size, 0)
  assert.equal(first.classes.size, 0)
  assert.ok(second.classes.has('is-pointer-active'))

  handlePointerMove(mouseAt({ closest: () => null }))
  assert.equal(second.style.size, 0)
  assert.equal(second.classes.size, 0)
  assert.equal(frames.size, 0)
})

test('spotlight does not schedule frames for touch, pen or reduced motion', () => {
  const { handlePointerMove, frames, reduceMotion } = setup()
  const target = gridCard()
  handlePointerMove({ ...mouseAt(target), pointerType: 'touch' })
  handlePointerMove({ ...mouseAt(target), pointerType: 'pen' })
  assert.equal(frames.size, 0)
  reduceMotion()
  handlePointerMove(mouseAt(target))
  assert.equal(frames.size, 0)
})

test('spotlight cancels pending work when leaving the directory or resetting the layout', () => {
  const { handlePointerMove, reset, frames } = setup()
  const target = gridCard()
  handlePointerMove(mouseAt(target))
  assert.equal(frames.size, 1)
  reset()
  assert.equal(frames.size, 0)
  assert.equal(target.style.size, 0)
  assert.equal(target.classes.size, 0)
})
