import { useId } from 'react'
import type { GalleryArtId } from '../data/site'

export function GalleryArt({
  art,
  title,
  gameTitle,
}: {
  art: GalleryArtId
  title: string
  gameTitle: string
}) {
  const uid = useId().replace(/:/g, '')
  const sky = `${uid}-sky`
  const cyan = `${uid}-cyan`
  const mag = `${uid}-mag`

  return (
    <svg className="gallery-art" viewBox="0 0 960 540" role="img" aria-label={title}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16302c" />
          <stop offset="55%" stopColor="#0c1614" />
          <stop offset="100%" stopColor="#031212" />
        </linearGradient>
        <linearGradient id={cyan} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5ff775" />
          <stop offset="100%" stopColor="#48884b" />
        </linearGradient>
        <linearGradient id={mag} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2b7391" />
          <stop offset="100%" stopColor="#6eb4c8" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill={`url(#${sky})`} />
      {art === 'town' && <Town cyan={cyan} mag={mag} />}
      {art === 'party' && <Party cyan={cyan} mag={mag} />}
      {art === 'battle' && <Battle cyan={cyan} mag={mag} />}
      {art === 'overworld' && <Overworld cyan={cyan} mag={mag} />}
      {art === 'keyart' && <KeyArt cyan={cyan} mag={mag} gameTitle={gameTitle} />}
      <rect x="18" y="18" width="924" height="504" fill="none" stroke="rgba(95,247,117,0.28)" />
      <text x="36" y="48" fill="#a7b5ad" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" letterSpacing="3">
        HD-2D STUDY
      </text>
    </svg>
  )
}

function Town({ cyan, mag }: { cyan: string; mag: string }) {
  return (
    <g>
      <circle cx="790" cy="108" r="42" fill="#5ff775" opacity="0.12" />
      <circle cx="790" cy="108" r="14" fill="#e8ffe9" />
      <path d="M0 250 C 180 210, 320 270, 500 230 S 780 200, 960 250 L 960 540 L 0 540 Z" fill="#12201c" />
      <Building x={70} y={188} w={150} h={210} roof="#2f3d38" wall="#1c2824" />
      <Building x={250} y={150} w={190} h={248} roof="#35443e" wall="#1e2c28" />
      <Building x={470} y={176} w={170} h={222} roof="#2f3d38" wall="#1a2622" />
      <Building x={670} y={200} w={200} h={198} roof="#33423c" wall="#1d2a26" />
      <Window x={108} y={250} fill={`url(#${cyan})`} />
      <Window x={150} y={250} fill={`url(#${mag})`} />
      <Window x={300} y={220} fill={`url(#${cyan})`} />
      <Window x={348} y={220} fill="#d8ffe0" />
      <Window x={520} y={240} fill={`url(#${mag})`} />
      <Window x={730} y={258} fill={`url(#${cyan})`} />
      <Window x={778} y={258} fill={`url(#${mag})`} />
      <rect x="0" y="398" width="960" height="142" fill="#0c1614" />
      <path d="M0 430 H960" stroke="#2c3b36" strokeWidth="10" />
      <path d="M80 430 V540 M240 430 V540 M470 430 V540 M700 430 V540 M880 430 V540" stroke="#1c2824" strokeWidth="8" />
      <ellipse cx="480" cy="455" rx="260" ry="16" fill="#17241f" />
    </g>
  )
}

function Building({
  x,
  y,
  w,
  h,
  roof,
  wall,
}: {
  x: number
  y: number
  w: number
  h: number
  roof: string
  wall: string
}) {
  return (
    <g>
      <polygon points={`${x},${y + 36} ${x + w / 2},${y} ${x + w},${y + 36} ${x + w},${y + h} ${x},${y + h}`} fill={wall} />
      <polygon points={`${x},${y + 36} ${x + w / 2},${y} ${x + w},${y + 36}`} fill={roof} />
    </g>
  )
}

function Window({ x, y, fill }: { x: number; y: number; fill: string }) {
  return <rect x={x} y={y} width="22" height="28" fill={fill} opacity="0.9" />
}

function Party({ cyan, mag }: { cyan: string; mag: string }) {
  return (
    <g>
      <Town cyan={cyan} mag={mag} />
      <rect x="0" y="0" width="960" height="540" fill="#031212" opacity="0.28" />
      <ellipse cx="480" cy="455" rx="300" ry="22" fill="#0c1614" />
      <Hero x={250} cloak="#24362e" accent={`url(#${cyan})`} />
      <Hero x={400} cloak="#2b7391" accent={`url(#${mag})`} />
      <Hero x={550} cloak="#1f3a32" accent={`url(#${cyan})`} />
      <Hero x={700} cloak="#60422d" accent={`url(#${mag})`} />
    </g>
  )
}

function Hero({ x, cloak, accent }: { x: number; cloak: string; accent: string }) {
  return (
    <g>
      <ellipse cx={x} cy="430" rx="34" ry="8" fill="#031212" opacity="0.45" />
      <path d={`M${x - 28} 300 L${x - 36} 420 L${x + 36} 420 L${x + 28} 300 Z`} fill={cloak} />
      <rect x={x - 16} y="248" width="32" height="54" rx="8" fill="#d7c2a3" />
      <path d={`M${x - 20} 250 Q${x} 228 ${x + 20} 250 L${x + 18} 268 L${x - 18} 268 Z`} fill="#1a2420" />
      <rect x={x - 10} y="268" width="20" height="5" fill={accent} />
      <rect x={x - 18} y="418" width="12" height="18" fill="#121a18" />
      <rect x={x + 6} y="418" width="12" height="18" fill="#121a18" />
    </g>
  )
}

function Battle({ cyan, mag }: { cyan: string; mag: string }) {
  return (
    <g>
      <Town cyan={cyan} mag={mag} />
      <rect x="0" y="0" width="960" height="540" fill="#031212" opacity="0.22" />
      <Hero x={210} cloak="#24362e" accent={`url(#${cyan})`} />
      <Hero x={310} cloak="#2b7391" accent={`url(#${mag})`} />
      <ellipse cx="700" cy="300" rx="70" ry="86" fill="#1d3330" />
      <ellipse cx="700" cy="250" rx="46" ry="40" fill="#27443c" />
      <rect x="676" y="246" width="14" height="8" fill={`url(#${mag})`} />
      <rect x="710" y="246" width="14" height="8" fill={`url(#${mag})`} />
      <rect x="70" y="400" width="820" height="88" fill="#0c1614" stroke="#5ff775" />
      <text x="96" y="434" fill="#a7b5ad" fontFamily="IBM Plex Sans, sans-serif" fontSize="14">
        PARTY
      </text>
      <rect x="96" y="448" width="180" height="10" fill={`url(#${cyan})`} />
      <rect x="96" y="466" width="120" height="10" fill={`url(#${mag})`} />
      <text x="620" y="452" fill="#eef4ef" fontFamily="IBM Plex Sans, sans-serif" fontSize="18">
        JRPG FRAME
      </text>
    </g>
  )
}

function Overworld({ cyan, mag }: { cyan: string; mag: string }) {
  return (
    <g>
      <rect x="70" y="80" width="820" height="400" fill="#16343c" />
      <path d="M70 300 C 220 250, 280 340, 430 280 S 700 220, 890 270 L 890 480 L 70 480 Z" fill="#1d4a3a" />
      <path d="M70 360 C 250 330, 340 400, 520 350 S 760 320, 890 370 L 890 480 L 70 480 Z" fill="#48884b" />
      <path d="M140 390 C 260 300, 340 340, 470 250 S 680 190, 820 230" fill="none" stroke={`url(#${cyan})`} strokeWidth="12" />
      <circle cx="250" cy="330" r="14" fill={`url(#${mag})`} />
      <circle cx="500" cy="232" r="14" fill="#5ff775" />
      <circle cx="730" cy="214" r="14" fill="#2b7391" />
      <polygon points="170,150 230,120 290,150 290,200 170,200" fill="#c49a76" />
      <polygon points="640,310 710,280 780,310 780,370 640,370" fill="#c49a76" />
      <rect x="214" y="168" width="18" height="22" fill="#5ff775" />
      <rect x="700" y="328" width="18" height="22" fill="#2b7391" />
    </g>
  )
}

function KeyArt({ cyan, mag, gameTitle }: { cyan: string; mag: string; gameTitle: string }) {
  return (
    <g>
      <Town cyan={cyan} mag={mag} />
      <rect x="0" y="0" width="960" height="540" fill="#031212" opacity="0.38" />
      <text
        x="480"
        y="260"
        textAnchor="middle"
        fill="#eef4ef"
        fontFamily="Orbitron, sans-serif"
        fontSize="64"
        letterSpacing="10"
      >
        {gameTitle.toUpperCase()}
      </text>
      <text
        x="480"
        y="304"
        textAnchor="middle"
        fill="#5ff775"
        fontFamily="IBM Plex Sans, sans-serif"
        fontSize="16"
        letterSpacing="5"
      >
        IN DEVELOPMENT
      </text>
      <rect x="330" y="328" width="300" height="2" fill={`url(#${mag})`} />
    </g>
  )
}
