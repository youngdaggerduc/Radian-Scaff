// Convert module shape definitions (full extents) to cannon-es compound body
// shapes (half-extents). Pass rotation through if present.
export function toCannonShapes(shapes) {
  return shapes.map(s => {
    const shape = {
      type: 'Box',
      args: [s.args[0] / 2, s.args[1] / 2, s.args[2] / 2],
      position: s.offset,
    }
    if (s.rotation) shape.rotation = s.rotation
    return shape
  })
}
