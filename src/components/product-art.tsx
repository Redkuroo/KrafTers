import type { ReactNode } from 'react'
import type { Illustration } from '@/data/catalog'

const c = (name: string) => `var(--art-${name})`
const line = { stroke: c('ink'), strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Flower({ x, y, r, petal, center }: { x: number; y: number; r: number; petal: string; center: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cy={-r * 0.55} rx={r * 0.3} ry={r * 0.45} transform={`rotate(${a})`} fill={petal} {...line} strokeWidth={2.5} />
      ))}
      <circle r={r * 0.28} fill={center} {...line} strokeWidth={2.5} />
    </g>
  )
}

function Sparkle({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const k = r * 0.22
  return (
    <path
      transform={`translate(${x} ${y})`}
      d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r}Z`}
      fill={fill}
      {...line}
      strokeWidth={2.5}
    />
  )
}

function Heart({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 26C-30 6-34-10-28-20-20-34-4-30 0-18 4-30 20-34 28-20 34-10 30 6 0 26Z"
      fill={fill}
      {...line}
      vectorEffect="non-scaling-stroke"
    />
  )
}

function Pin({ x, y, r, fill, children }: { x: number; y: number; r: number; fill: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={5} cy={9} r={r} fill={c('ink')} opacity={0.12} />
      <circle r={r} fill={fill} {...line} />
      <circle r={r - 9} fill="none" stroke={c('ink')} strokeWidth={1.5} opacity={0.25} />
      {children}
      <path d={`M${-r * 0.68} ${-r * 0.2}A${r * 0.72} ${r * 0.72} 0 0 1 ${-r * 0.25} ${-r * 0.67}`} fill="none" stroke={c('paper')} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    </g>
  )
}

const art: Record<Illustration, ReactNode> = {
  pins: (
    <>
      <Pin x={165} y={165} r={88} fill={c('pink')}>
        <Flower x={0} y={0} r={52} petal={c('paper')} center={c('gold')} />
      </Pin>
      <Pin x={282} y={262} r={58} fill={c('paper')}>
        <Heart x={0} y={4} s={0.95} fill={c('pink-deep')} />
      </Pin>
      <Pin x={128} y={298} r={42} fill={c('gold-soft')}>
        <Sparkle x={0} y={0} r={22} fill={c('paper')} />
      </Pin>
    </>
  ),
  keychain: (
    <g transform="rotate(-14 200 200)">
      <rect x={150} y={172} width={120} height={160} rx={34} fill={c('ink')} opacity={0.12} />
      <circle cx={200} cy={82} r={40} fill="none" stroke={c('ink')} strokeWidth={13} />
      <circle cx={200} cy={82} r={40} fill="none" stroke={c('gold-soft')} strokeWidth={7} />
      <rect x={190} y={114} width={20} height={34} rx={10} fill="none" {...line} strokeWidth={5} />
      <rect x={140} y={160} width={120} height={160} rx={34} fill={c('paper')} {...line} />
      <rect x={154} y={196} width={92} height={110} rx={22} fill={c('pink')} />
      <path d="M156 280q22-22 44 0t44 0v4a22 22 0 0 1-22 22h-48a22 22 0 0 1-22-22Z" fill={c('pink-deep')} />
      <Sparkle x={200} y={238} r={26} fill={c('paper')} />
      <circle cx={200} cy={178} r={8} fill={c('gold-soft')} {...line} />
      <rect x={190} y={140} width={20} height={40} rx={10} fill="none" {...line} strokeWidth={5} />
    </g>
  ),
  stickers: (
    <>
      <g transform="rotate(-8 170 200)">
        <rect x={88} y={88} width={180} height={240} rx={10} fill={c('ink')} opacity={0.1} />
        <rect x={80} y={78} width={180} height={240} rx={10} fill={c('paper')} {...line} />
        <circle cx={130} cy={135} r={32} fill={c('pink')} {...line} strokeWidth={2.5} />
        <circle cx={120} cy={130} r={3.5} fill={c('ink')} />
        <circle cx={140} cy={130} r={3.5} fill={c('ink')} />
        <path d="M118 145q12 11 24 0" fill="none" {...line} />
        <Flower x={208} y={140} r={34} petal={c('gold-soft')} center={c('pink-deep')} />
        <Heart x={130} y={215} s={1} fill={c('pink-soft')} />
        <Sparkle x={208} y={215} r={30} fill={c('pink-deep')} />
        <rect x={104} y={266} width={132} height={30} rx={15} fill={c('gold')} {...line} strokeWidth={2.5} />
        <path d="M130 281h80" {...line} stroke={c('paper')} strokeWidth={4} />
      </g>
      <g transform="rotate(14 285 230)">
        <path d="M262 150h52l22 30v140a8 8 0 0 1-8 8h-80a8 8 0 0 1-8-8V180Z" fill={c('ink')} opacity={0.12} />
        <path d="M256 142h52l22 30v140a8 8 0 0 1-8 8h-80a8 8 0 0 1-8-8V172Z" fill={c('gold-soft')} {...line} />
        <circle cx={282} cy={172} r={9} fill={c('paper')} {...line} />
        <path d="M282 172C270 120 320 110 310 70" fill="none" stroke={c('pink-deep')} strokeWidth={4} strokeLinecap="round" />
        <path d="M256 230h52M256 252h52M256 274h32" {...line} opacity={0.6} />
      </g>
    </>
  ),
  notebook: (
    <>
      <g transform="rotate(-10 180 200)">
        <rect x={96} y={84} width={170} height={236} rx={10} fill={c('gold-soft')} {...line} />
      </g>
      <g transform="rotate(5 210 200)">
        <rect x={132} y={90} width={176} height={244} rx={10} fill={c('ink')} opacity={0.12} />
        <rect x={128} y={84} width={172} height={240} rx={10} fill={c('paper')} {...line} />
        <rect x={120} y={76} width={172} height={240} rx={10} fill={c('pink-deep')} {...line} />
        <path d="M146 78v236" {...line} />
        <path d="M176 230v-60a42 42 0 0 1 84 0v60Z" fill={c('pink-soft')} {...line} strokeWidth={2.5} />
        <circle cx={218} cy={180} r={20} fill={c('pink')} />
        <path d="M178 214q20-14 40 0t40 0v14h-80Z" fill={c('gold')} />
        <path d="M186 262h64" {...line} stroke={c('paper')} strokeWidth={4} />
        <path d="M226 316v34l11-9 11 9v-34" fill={c('pink')} {...line} strokeWidth={2.5} />
      </g>
      <g transform="rotate(18 330 220)">
        <path d="M322 130h16v150l-8 22-8-22Z" fill={c('gold')} {...line} strokeWidth={2.5} />
        <path d="M322 280h16" {...line} strokeWidth={2.5} />
        <rect x={322} y={116} width={16} height={16} rx={4} fill={c('pink')} {...line} strokeWidth={2.5} />
      </g>
    </>
  ),
  mug: (
    <>
      <ellipse cx={196} cy={318} rx={112} ry={16} fill={c('ink')} opacity={0.12} />
      <path d="M262 160h22a44 44 0 0 1 0 88h-22" fill="none" stroke={c('ink')} strokeWidth={26} />
      <path d="M262 160h22a44 44 0 0 1 0 88h-22" fill="none" stroke={c('paper')} strokeWidth={19} />
      <path d="M108 128h160v160a28 28 0 0 1-28 28H136a28 28 0 0 1-28-28Z" fill={c('paper')} {...line} />
      <ellipse cx={188} cy={128} rx={80} ry={16} fill={c('pink-soft')} {...line} />
      <path d="M110 270h156v18a26 26 0 0 1-26 26H136a26 26 0 0 1-26-26Z" fill={c('pink')} />
      <path d="M108 128v160a28 28 0 0 0 28 28h104a28 28 0 0 0 28-28V128" fill="none" {...line} />
      <Flower x={188} y={210} r={40} petal={c('pink-soft')} center={c('gold')} />
      <path d="M164 96c-12-14 12-20 0-36M196 90c-12-14 12-20 0-36M226 98c-10-12 10-18 0-30" fill="none" {...line} stroke={c('gold')} strokeWidth={4} />
    </>
  ),
  packaging: (
    <>
      <ellipse cx={200} cy={322} rx={130} ry={16} fill={c('ink')} opacity={0.12} />
      <path d="M96 176h208v128a12 12 0 0 1-12 12H108a12 12 0 0 1-12-12Z" fill={c('paper')} {...line} />
      <rect x={82} y={136} width={236} height={48} rx={8} fill={c('cream')} {...line} />
      <rect x={180} y={136} width={40} height={180} fill={c('pink')} {...line} />
      <path d="M200 136c-30-60-92-50-74-18 10 18 50 20 74 18ZM200 136c30-60 92-50 74-18-10 18-50 20-74 18Z" fill={c('pink')} {...line} />
      <circle cx={200} cy={132} r={13} fill={c('pink-deep')} {...line} />
      <g transform="rotate(-12 140 250)">
        <rect x={112} y={222} width={56} height={56} rx={28} fill={c('gold-soft')} {...line} strokeWidth={2.5} />
        <Sparkle x={140} y={250} r={15} fill={c('paper')} />
      </g>
      <path d="M240 270h40M240 286h26" {...line} opacity={0.5} />
    </>
  ),
  generic: (
    <>
      <rect x={110} y={110} width={180} height={180} rx={20} fill={c('paper')} {...line} />
      <Sparkle x={200} y={200} r={48} fill={c('pink')} />
    </>
  ),
}

export function ProductArt({ name, className }: { name: Illustration; className?: string }) {
  return (
    <svg viewBox="20 20 360 360" className={className} aria-hidden focusable="false">
      <circle cx={200} cy={200} r={150} fill="var(--art-shade)" opacity={0.7} />
      {art[name] ?? art.generic}
    </svg>
  )
}
