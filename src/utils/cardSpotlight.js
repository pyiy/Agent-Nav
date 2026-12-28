const CARD_SELECTOR = '[data-card-spotlight]'

export const createCardSpotlightController = ({ requestFrame, cancelFrame, prefersReducedMotion }) => {
  let activeCard = null
  let pendingFrame = null
  let pendingPoint = null

  const clearActiveCard = () => {
    if (!activeCard) return
    activeCard.classList.remove('is-pointer-active')
    activeCard.style.removeProperty('--spot-x')
    activeCard.style.removeProperty('--spot-y')
    activeCard = null
  }

  const reset = () => {
    if (pendingFrame !== null) cancelFrame(pendingFrame)
    pendingFrame = null
    pendingPoint = null
    clearActiveCard()
  }

  const paint = () => {
    pendingFrame = null
    const { card, clientX, clientY } = pendingPoint
    pendingPoint = null
    if (prefersReducedMotion() || !card.matches(CARD_SELECTOR)) {
      clearActiveCard()
      return
    }

    const { left, top } = card.getBoundingClientRect()
    if (activeCard !== card) clearActiveCard()
    card.style.setProperty('--spot-x', `${clientX - left}px`)
    card.style.setProperty('--spot-y', `${clientY - top}px`)
    if (activeCard !== card) card.classList.add('is-pointer-active')
    activeCard = card
  }

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const card = event.target?.closest?.(CARD_SELECTOR)
    if (!card || prefersReducedMotion()) {
      reset()
      return
    }

    pendingPoint = { card, clientX: event.clientX, clientY: event.clientY }
    if (pendingFrame === null) pendingFrame = requestFrame(paint)
  }

  return { handlePointerMove, reset }
}
