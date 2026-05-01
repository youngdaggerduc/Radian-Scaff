// Bag-shuffle module selection (à la Tetris): all modules appear once before
// any repeats. After a refill, swap if the new bag's first index equals the
// last-drawn so the player never sees an immediate back-to-back duplicate.

function shuffleIndices(n) {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp
  }
  return a
}

export function createBag(moduleCount) {
  return shuffleIndices(moduleCount)
}

export function drawFromBag(bag, moduleCount, lastIdx) {
  let next = bag
  if (next.length === 0) {
    next = createBag(moduleCount)
    if (next.length > 1 && next[0] === lastIdx) {
      const tmp = next[0]; next[0] = next[1]; next[1] = tmp
    }
  }
  return { idx: next[0], rest: next.slice(1) }
}

// Per-spawn variation: small hue shift + small rotation around Z + a one-time
// lateral impulse applied on first contact. landingKick is a CONSTANT-magnitude
// impulse (not scaled by mass) so heavier pieces visibly shrug it off — that is
// the "feels heavier" mechanic.
export function rollVariant() {
  return {
    hueShift: (Math.random() - 0.5) * 0.16,    // ±0.08 hue rotation in [0,1]
    rotationZ: (Math.random() - 0.5) * 0.22,   // ±0.11 rad (~±6.3°) — slightly tamed
    landingKick: (Math.random() - 0.5) * 1.0,  // ±0.5 N·s lateral impulse on landing
  }
}
