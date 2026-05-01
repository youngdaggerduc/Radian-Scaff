import OutlinedBox from './OutlinedBox'

const NO_ROT = [0, 0, 0]

function ShapeList({ shapes, fallbackColor, hueShift }) {
  return shapes.map((s, i) => (
    <OutlinedBox
      key={i}
      args={s.args}
      position={s.offset}
      rotation={s.rotation ?? NO_ROT}
      color={s.color ?? fallbackColor}
      hueShift={hueShift}
    />
  ))
}

function VisualAttachment({ attachment, hueShift }) {
  const ca = attachment.childAnchor ?? [0, 0, 0]
  const restPos = [
    attachment.anchor[0] - ca[0],
    attachment.anchor[1] - ca[1],
    0,
  ]
  return (
    <group position={restPos}>
      <ShapeList
        shapes={attachment.shapes}
        fallbackColor={attachment.color}
        hueShift={hueShift}
      />
    </group>
  )
}

export default function ModuleRenderer({
  module,
  renderAttachments = true,
  hueShift = 0,
}) {
  return (
    <>
      <ShapeList
        shapes={module.shapes}
        fallbackColor={module.color}
        hueShift={hueShift}
      />
      {renderAttachments && module.attachments?.map((att, i) => (
        <VisualAttachment key={`a-${i}`} attachment={att} hueShift={hueShift} />
      ))}
    </>
  )
}
