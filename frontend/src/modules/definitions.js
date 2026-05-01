// Scaffolding language: every module = (vertical posts | horizontal beams |
// diagonal braces) + a distinguishing add-on (plank, rung, deck, etc.).
// Frame elements use module.color; planks/decks override with a lighter accent.
// Diagonal braces use { rotation: [0, 0, angleZ] }.

const PI4 = Math.PI / 4

export const MODULES = [
  {
    id: 'widePlank',
    label: 'Walking Plank',
    mass: 3,
    color: '#f97316',
    shapes: [
      // two short scaffold posts
      { args: [0.4, 1.2, 0.4], offset: [-2.0, -0.4, 0] },
      { args: [0.4, 1.2, 0.4], offset: [ 2.0, -0.4, 0] },
      // wide plank deck on top (add-on)
      { args: [5.2, 0.38, 0.4], offset: [0, 0.4, 0], color: '#fed7aa' },
    ],
  },
  {
    id: 'narrowTower',
    label: 'Tower Post',
    mass: 2,
    color: '#facc15',
    shapes: [
      // tall vertical post
      { args: [0.5, 3.6, 0.4], offset: [0, 0, 0] },
      // top + bottom cross-bars
      { args: [1.6, 0.3, 0.4], offset: [0,  1.6, 0] },
      { args: [1.6, 0.3, 0.4], offset: [0, -1.6, 0] },
    ],
  },
  {
    id: 'scaffoldFrame',
    label: 'Scaffold Frame',
    mass: 5,
    color: '#a78bfa',
    shapes: [
      // hollow rectangle frame
      { args: [4.0, 0.35, 0.4], offset: [0,  1.5, 0] },
      { args: [4.0, 0.35, 0.4], offset: [0, -1.5, 0] },
      { args: [0.35, 3.0, 0.4], offset: [-2,  0,  0] },
      { args: [0.35, 3.0, 0.4], offset: [ 2,  0,  0] },
      // diagonal cross brace
      { args: [4.6, 0.22, 0.4], offset: [0, 0, 0],
        rotation: [0, 0, Math.atan2(3, 4)] },
    ],
  },
  {
    id: 'tBar',
    label: 'T-Support',
    mass: 3.5,
    color: '#38bdf8',
    shapes: [
      // vertical post + foot
      { args: [0.5, 2.6, 0.4], offset: [0, -0.1, 0] },
      { args: [1.6, 0.35, 0.4], offset: [0, -1.4, 0] },
      // top deck (add-on)
      { args: [4.2, 0.4, 0.4], offset: [0, 1.1, 0], color: '#bae6fd' },
    ],
  },
  {
    id: 'lShape',
    label: 'Corner Frame',
    mass: 3,
    color: '#fb7185',
    shapes: [
      // vertical post
      { args: [0.45, 3.0, 0.4], offset: [-1.65, 0.3, 0] },
      // horizontal plank (add-on)
      { args: [3.3, 0.45, 0.4], offset: [0.15, -1.2, 0], color: '#fecdd3' },
      // diagonal corner brace
      { args: [2.0, 0.25, 0.4], offset: [-0.5, -0.3, 0],
        rotation: [0, 0, -PI4] },
    ],
  },
  {
    id: 'doubleBeam',
    label: 'Twin Rail',
    mass: 4,
    color: '#4ade80',
    shapes: [
      // two horizontal beams
      { args: [4.6, 0.38, 0.4], offset: [0,  0.55, 0] },
      { args: [4.6, 0.38, 0.4], offset: [0, -0.55, 0] },
      // end posts connecting them
      { args: [0.35, 1.5, 0.4], offset: [-2.0, 0, 0] },
      { args: [0.35, 1.5, 0.4], offset: [ 2.0, 0, 0] },
    ],
  },
  {
    id: 'platformLegs',
    label: 'Work Platform',
    mass: 4.5,
    color: '#f59e0b',
    shapes: [
      // top deck (add-on)
      { args: [4.2, 0.4, 0.4], offset: [0, 1.6, 0], color: '#fde68a' },
      // two scaffold legs
      { args: [0.38, 3.2, 0.4], offset: [-1.8, 0, 0] },
      { args: [0.38, 3.2, 0.4], offset: [ 1.8, 0, 0] },
      // X-brace between legs
      { args: [3.8, 0.22, 0.4], offset: [0, 0, 0],
        rotation: [0, 0,  Math.atan2(3.0, 3.6)] },
      { args: [3.8, 0.22, 0.4], offset: [0, 0, 0],
        rotation: [0, 0, -Math.atan2(3.0, 3.6)] },
    ],
  },
  {
    id: 'crate',
    label: 'Tool Crate',
    mass: 6,
    color: '#ec4899',
    shapes: [
      // frame outline
      { args: [2.4, 0.3, 0.4], offset: [0,  1.05, 0] },
      { args: [2.4, 0.3, 0.4], offset: [0, -1.05, 0] },
      { args: [0.3, 1.8, 0.4], offset: [-1.05, 0, 0] },
      { args: [0.3, 1.8, 0.4], offset: [ 1.05, 0, 0] },
      // X cross-brace
      { args: [2.6, 0.18, 0.4], offset: [0, 0, 0], rotation: [0, 0,  PI4] },
      { args: [2.6, 0.18, 0.4], offset: [0, 0, 0], rotation: [0, 0, -PI4] },
    ],
  },
  {
    id: 'ladder',
    label: 'Ladder',
    mass: 4,
    color: '#06b6d4',
    shapes: [
      // two side rails
      { args: [0.35, 4.6, 0.4], offset: [-1.2,  0,   0] },
      { args: [0.35, 4.6, 0.4], offset: [ 1.2,  0,   0] },
      // rungs (add-on)
      { args: [2.4, 0.28, 0.4], offset: [0,  1.5, 0], color: '#67e8f9' },
      { args: [2.4, 0.28, 0.4], offset: [0,  0,   0], color: '#67e8f9' },
      { args: [2.4, 0.28, 0.4], offset: [0, -1.5, 0], color: '#67e8f9' },
    ],
  },
  {
    id: 'offsetBrace',
    label: 'Diagonal Brace',
    mass: 3,
    color: '#84cc16',
    shapes: [
      // two offset horizontal beams
      { args: [3.0, 0.4, 0.4], offset: [-0.9,  0.7, 0] },
      { args: [3.0, 0.4, 0.4], offset: [ 0.9, -0.7, 0] },
      // diagonal connector between them
      { args: [2.4, 0.3, 0.4], offset: [0, 0, 0], rotation: [0, 0, -PI4] },
    ],
  },
  {
    id: 'wideFrame',
    label: 'Wide Frame',
    mass: 6,
    color: '#c084fc',
    shapes: [
      // wide hollow rectangle
      { args: [6.0, 0.35, 0.4], offset: [0,  1.3, 0] },
      { args: [6.0, 0.35, 0.4], offset: [0, -1.3, 0] },
      { args: [0.35, 2.6, 0.4], offset: [-3,  0, 0] },
      { args: [0.35, 2.6, 0.4], offset: [ 3,  0, 0] },
      // X-brace inside
      { args: [6.4, 0.22, 0.4], offset: [0, 0, 0],
        rotation: [0, 0,  Math.atan2(2.6, 6.0)] },
      { args: [6.4, 0.22, 0.4], offset: [0, 0, 0],
        rotation: [0, 0, -Math.atan2(2.6, 6.0)] },
    ],
  },
  {
    id: 'cross',
    label: 'X-Brace',
    mass: 4,
    color: '#f43f5e',
    shapes: [
      // pure scaffold X-brace (two diagonals)
      { args: [4.5, 0.4, 0.4], offset: [0, 0, 0], rotation: [0, 0,  PI4] },
      { args: [4.5, 0.4, 0.4], offset: [0, 0, 0], rotation: [0, 0, -PI4] },
      // small connecting hub for visual readability
      { args: [0.7, 0.7, 0.4], offset: [0, 0, 0], color: '#fecdd3' },
    ],
  },
  {
    id: 'stairSteps',
    label: 'Step Frame',
    mass: 4.5,
    color: '#0ea5e9',
    shapes: [
      // step decks (add-on)
      { args: [1.8, 0.4, 0.4], offset: [-1.8, -0.6, 0], color: '#bae6fd' },
      { args: [1.8, 0.4, 0.4], offset: [ 0,    0,   0], color: '#bae6fd' },
      { args: [1.8, 0.4, 0.4], offset: [ 1.8,  0.6, 0], color: '#bae6fd' },
      // small scaffold posts under each step
      { args: [0.3, 0.7, 0.4], offset: [-1.8, -1.15, 0] },
      { args: [0.3, 0.7, 0.4], offset: [ 0,   -0.55, 0] },
      { args: [0.3, 0.7, 0.4], offset: [ 1.8,  0.05, 0] },
    ],
  },
  {
    id: 'doublePlatform',
    label: 'Bi-Level Deck',
    mass: 4,
    color: '#fbbf24',
    shapes: [
      // two offset platform decks (add-on)
      { args: [3.6, 0.4, 0.4], offset: [-1.0,  0.55, 0], color: '#fef3c7' },
      { args: [3.6, 0.4, 0.4], offset: [ 1.0, -0.55, 0], color: '#fef3c7' },
      // connecting posts between levels
      { args: [0.3, 0.8, 0.4], offset: [-0.5, 0, 0] },
      { args: [0.3, 0.8, 0.4], offset: [ 0.5, 0, 0] },
    ],
  },
  {
    id: 'pyramid',
    label: 'Pyramid Tower',
    mass: 5,
    color: '#ff6b6b',
    shapes: [
      // 3 horizontal levels (add-on decks)
      { args: [5.0, 0.38, 0.4], offset: [0, -0.8, 0], color: '#fed7d7' },
      { args: [3.2, 0.38, 0.4], offset: [0,  0,   0], color: '#fed7d7' },
      { args: [1.6, 0.38, 0.4], offset: [0,  0.8, 0], color: '#fed7d7' },
      // connecting scaffold posts between levels
      { args: [0.3, 0.6, 0.4], offset: [-1.2, -0.4, 0] },
      { args: [0.3, 0.6, 0.4], offset: [ 1.2, -0.4, 0] },
      { args: [0.3, 0.6, 0.4], offset: [-0.6,  0.4, 0] },
      { args: [0.3, 0.6, 0.4], offset: [ 0.6,  0.4, 0] },
    ],
  },

  // ─────────────────────────  CHAOS MODULES  ─────────────────────────
  // Special pieces with off-center mass and/or constraint-linked dangling
  // bodies. Designed to make stacking unpredictable and funny.

  {
    id: 'tinyHouse',
    label: 'Tiny House',
    mass: 5,
    color: '#f59e0b',
    shapes: [
      // scaffold base
      { args: [0.4, 1.2, 0.4], offset: [-1.5, -1.4, 0] },
      { args: [0.4, 1.2, 0.4], offset: [ 1.5, -1.4, 0] },
      { args: [3.8, 0.3, 0.4], offset: [0, -0.85, 0], color: '#fde68a' },
      // house body (intentionally offset to the right)
      { args: [2.2, 1.6, 0.4], offset: [0.4, 0.05, 0], color: '#fef3c7' },
      // slanted roof beam
      { args: [2.8, 0.32, 0.4], offset: [0.4, 0.95, 0],
        rotation: [0, 0, Math.PI / 12], color: '#dc2626' },
      // chimney
      { args: [0.32, 0.6, 0.4], offset: [1.2, 1.4, 0], color: '#475569' },
      // door + window (subtle z offset so outlines don't z-fight)
      { args: [0.4, 0.7, 0.4], offset: [0.0, -0.3, 0.05], color: '#7c2d12' },
      { args: [0.45, 0.45, 0.4], offset: [1.0, 0.2, 0.05], color: '#7dd3fc' },
    ],
  },

  {
    id: 'waterTank',
    label: 'Water Tank',
    mass: 9, // heavy and top-heavy → very tippy
    color: '#0e7490',
    shapes: [
      // splayed scaffold legs
      { args: [0.45, 2.6, 0.4], offset: [-1.6, -0.8, 0] },
      { args: [0.45, 2.6, 0.4], offset: [ 1.6, -0.8, 0] },
      // X cross-brace between legs
      { args: [3.6, 0.25, 0.4], offset: [0, -0.8, 0],
        rotation: [0, 0,  Math.atan2(2.0, 3.2)] },
      { args: [3.6, 0.25, 0.4], offset: [0, -0.8, 0],
        rotation: [0, 0, -Math.atan2(2.0, 3.2)] },
      // tank body
      { args: [2.8, 2.0, 0.4], offset: [0, 1.3, 0], color: '#22d3ee' },
      // cap rims (bands)
      { args: [3.2, 0.3, 0.4], offset: [0, 2.4, 0] },
      { args: [3.2, 0.3, 0.4], offset: [0, 0.3, 0] },
      // pipe sticking out the side + valve wheel
      { args: [0.3, 1.2, 0.4], offset: [1.7, 0.9, 0], color: '#475569' },
      { args: [0.6, 0.6, 0.4], offset: [1.7, 1.7, 0], color: '#dc2626' },
    ],
  },

  {
    id: 'hangingBucket',
    label: 'Hanging Bucket',
    mass: 4,
    color: '#a16207',
    shapes: [
      // gantry: two posts + top beam + diagonal brace
      { args: [0.4, 2.2, 0.4], offset: [-2.0, 0.5, 0] },
      { args: [0.4, 2.2, 0.4], offset: [ 2.0, 0.5, 0] },
      { args: [4.6, 0.4, 0.4], offset: [0, 1.4, 0] },
      { args: [3.6, 0.25, 0.4], offset: [0, 0.5, 0],
        rotation: [0, 0, Math.atan2(0.9, 3.6)] },
    ],
    attachments: [
      {
        // hangs from underside of top beam, swings on a point-to-point constraint
        anchor: [0, 1.2, 0],
        childAnchor: [0, 1.5, 0],
        mass: 1.5,
        color: '#ca8a04',
        shapes: [
          { args: [0.13, 1.0, 0.4], offset: [0, 1.0, 0], color: '#1f2937' }, // chain
          { args: [1.4, 1.0, 0.4], offset: [0, 0, 0] },                      // bucket body
          { args: [1.7, 0.22, 0.4], offset: [0, 0.5, 0] },                   // rim
          { args: [0.18, 0.55, 0.4], offset: [-0.6, 0.65, 0],
            rotation: [0, 0,  Math.PI / 8], color: '#1f2937' },              // handle L
          { args: [0.18, 0.55, 0.4], offset: [ 0.6, 0.65, 0],
            rotation: [0, 0, -Math.PI / 8], color: '#1f2937' },              // handle R
        ],
      },
    ],
  },

  {
    id: 'crane',
    label: 'Crane Arm',
    mass: 6,
    color: '#dc2626',
    shapes: [
      // tall vertical post (offset left for asymmetry)
      { args: [0.5, 4.0, 0.4], offset: [-1.6, 0.2, 0] },
      // wide foot
      { args: [1.6, 0.4, 0.4], offset: [-1.6, -2.0, 0], color: '#7f1d1d' },
      // long horizontal arm extending to the right
      { args: [4.6, 0.45, 0.4], offset: [0.7, 1.8, 0] },
      // diagonal support brace under the arm
      { args: [2.8, 0.3, 0.4], offset: [-0.6, 1.0, 0],
        rotation: [0, 0, Math.atan2(1.6, 2.4)] },
      // counterweight on the short side
      { args: [0.9, 0.9, 0.4], offset: [-2.4, 1.8, 0], color: '#1f2937' },
    ],
    attachments: [
      {
        // hook dangles from far end of arm, swings on constraint
        anchor: [2.8, 1.55, 0],
        childAnchor: [0, 0.85, 0],
        mass: 1.0,
        color: '#fbbf24',
        shapes: [
          { args: [0.13, 1.0, 0.4], offset: [0, 0.4, 0], color: '#1f2937' }, // chain
          { args: [0.7, 0.4, 0.4], offset: [0, -0.3, 0] },                    // hook block
          { args: [0.22, 0.6, 0.4], offset: [-0.18, -0.75, 0],
            rotation: [0, 0, -Math.PI / 4] },                                 // hook curve
        ],
      },
    ],
  },

  {
    id: 'crookedTower',
    label: 'Crooked Tower',
    mass: 5,
    color: '#a855f7',
    shapes: [
      // tall left post
      { args: [0.5, 3.6, 0.4], offset: [-1.4, 0, 0] },
      // shorter right post
      { args: [0.5, 2.0, 0.4], offset: [ 1.6, -0.8, 0] },
      // slanted top beam connecting them
      { args: [3.4, 0.4, 0.4], offset: [0.1, 1.4, 0],
        rotation: [0, 0, Math.atan2(-1.0, 3.0)] },
      // bottom beam
      { args: [2.6, 0.35, 0.4], offset: [0.3, -1.7, 0] },
      // off-center heavy block (shifts COM to the left)
      { args: [1.4, 1.4, 0.4], offset: [-1.4, 0.6, 0], color: '#475569' },
      // diagonal brace
      { args: [3.0, 0.22, 0.4], offset: [0.1, -0.4, 0],
        rotation: [0, 0, -Math.atan2(2.0, 2.8)] },
      // little flag on top
      { args: [1.0, 0.7, 0.4], offset: [-0.6, 2.2, 0], color: '#ec4899' },
    ],
  },

  {
    id: 'billboard',
    label: 'Billboard',
    mass: 4,
    color: '#7c3aed',
    shapes: [
      // two scaffold posts
      { args: [0.45, 3.4, 0.4], offset: [-1.2, -0.6, 0] },
      { args: [0.45, 3.4, 0.4], offset: [ 1.2, -0.6, 0] },
      // X-brace between posts
      { args: [3.0, 0.22, 0.4], offset: [0, -0.6, 0], rotation: [0, 0,  Math.PI / 4] },
      { args: [3.0, 0.22, 0.4], offset: [0, -0.6, 0], rotation: [0, 0, -Math.PI / 4] },
      // sign panel offset to right of posts (chaotic asymmetric weight)
      { args: [4.4, 1.8, 0.4], offset: [0.6, 1.5, 0], color: '#fde047' },
      { args: [4.6, 0.3, 0.4], offset: [0.6, 2.55, 0], color: '#dc2626' },
      { args: [4.6, 0.3, 0.4], offset: [0.6, 0.45, 0], color: '#dc2626' },
      // text bars on the sign
      { args: [2.6, 0.25, 0.4], offset: [0.6, 1.85, 0.05], color: '#7f1d1d' },
      { args: [2.0, 0.25, 0.4], offset: [0.6, 1.45, 0.05], color: '#7f1d1d' },
      { args: [3.0, 0.25, 0.4], offset: [0.6, 1.05, 0.05], color: '#7f1d1d' },
    ],
  },
]
