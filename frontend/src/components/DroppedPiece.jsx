import { useRef, useState, useEffect } from 'react'
import { useCompoundBody, usePointToPointConstraint } from '@react-three/cannon'
import ModuleRenderer from './ModuleRenderer'
import OutlinedBox from './OutlinedBox'
import { toCannonShapes } from '../modules/toCannonShapes'

const NO_ROT = [0, 0, 0]

function HangingAttachment({ parentRef, parentPosition, attachment, hueShift }) {
  const childAnchor = attachment.childAnchor ?? [0, 0, 0]
  const initialPos = [
    parentPosition[0] + attachment.anchor[0] - childAnchor[0],
    parentPosition[1] + attachment.anchor[1] - childAnchor[1],
    0,
  ]

  const [childRef] = useCompoundBody(() => ({
    mass: attachment.mass,
    position: initialPos,
    shapes: toCannonShapes(attachment.shapes),
    // Loose damping so hanging pieces visibly swing for several seconds
    linearDamping: 0.25,
    angularDamping: 0.28,
    linearFactor: [1, 1, 0],
    angularFactor: [0, 0, 1],
  }))

  usePointToPointConstraint(parentRef, childRef, {
    pivotA: attachment.anchor,
    pivotB: childAnchor,
  })

  return (
    <group ref={childRef}>
      {attachment.shapes.map((s, i) => (
        <OutlinedBox
          key={i}
          args={s.args}
          position={s.offset}
          rotation={s.rotation ?? NO_ROT}
          color={s.color ?? attachment.color}
          hueShift={hueShift}
        />
      ))}
    </group>
  )
}

export default function DroppedPiece({ position, module, variant }) {
  const { hueShift, rotationZ, landingKick } = variant
  const [hasLanded, setHasLanded] = useState(false)
  const kickedRef = useRef(false)

  const [ref, api] = useCompoundBody(() => ({
    mass: module.mass,
    position,
    rotation: [0, 0, rotationZ],
    shapes: toCannonShapes(module.shapes),
    // Tight damping so wobbles settle quickly — pieces stack reliably
    linearDamping: 0.18,
    angularDamping: 0.88,
    linearFactor: [1, 1, 0],
    angularFactor: [0, 0, 1],
    onCollide: () => setHasLanded(true),
  }))

  // Fire the lateral landing impulse exactly once. Constant magnitude (not
  // mass-scaled) → heavy pieces shrug it off, light pieces get a clear wobble
  // — that's the "feels heavier" mechanic.
  useEffect(() => {
    if (!hasLanded || kickedRef.current) return
    kickedRef.current = true
    api.applyLocalImpulse([landingKick, 0, 0], [0, 0, 0])
  }, [hasLanded, api, landingKick])

  return (
    <>
      <group ref={ref}>
        <ModuleRenderer module={module} renderAttachments={false} hueShift={hueShift} />
      </group>
      {module.attachments?.map((att, i) => (
        <HangingAttachment
          key={`a-${i}`}
          parentRef={ref}
          parentPosition={position}
          attachment={att}
          hueShift={hueShift}
        />
      ))}
    </>
  )
}
