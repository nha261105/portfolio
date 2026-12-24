import type { SceneNodeId } from '../../constants/scene';

/**
 * Flat drawings for the scene, centred on 0,0 and about 60 units wide.
 * Light comes from the top left: --face is the lit side, --shade the far side.
 */
const SceneGlyph = ({ id }: { id: SceneNodeId }) => {
  switch (id) {
    case 'people':
      return (
        <>
          <rect x={-34} y={-27} width={42} height={30} rx={4} fill="var(--deep)" />
          <rect x={-29} y={-22} width={32} height={20} rx={1.5} fill="var(--field-ink)" />
          <rect x={-17} y={-13} width={50} height={35} rx={4.5} fill="var(--face)" />
          <rect x={-12} y={-8} width={40} height={25} rx={2} fill="var(--field-ink)" />
          <path d="M-7 -1.5h16M-7 4h24M-7 9.5h11" stroke="var(--shade)" strokeWidth={2.4} strokeLinecap="round" />
          <path d="M3 22h10l2.5 7H.5z" fill="var(--shade)" />
          <path d="M-5 29.5h26" stroke="var(--face)" strokeWidth={3} strokeLinecap="round" />
        </>
      );
    case 'proxy':
      return (
        <>
          <path d="M0 -30 26 -15V15L0 30-26 15V-15Z" fill="var(--face)" />
          <path d="M0 -30 26 -15V15L0 30Z" fill="var(--shade)" />
          <path d="M-12 -9h24M-7.5 0h15M-3 9h6" stroke="var(--field-ink)" strokeWidth={3.6} strokeLinecap="round" />
        </>
      );
    case 'api':
      return (
        <>
          <rect x={-42} y={-33} width={84} height={66} rx={13} fill="var(--shade)" />
          <path d="M-42 -20A13 13 0 0 1-29 -33H29A13 13 0 0 1 42 -20V15H-42Z" fill="var(--face)" />
          <text y={-1} textAnchor="middle" fontSize={23} fontWeight={700} fontFamily="var(--font-display)" fill="var(--field-ink)">
            API
          </text>
          <circle cx={-29} cy={24} r={2.6} fill="var(--field-ink)" />
          <circle cx={-20} cy={24} r={2.6} fill="var(--field-ink)" />
          <path d="M4 24h26" stroke="var(--field-ink)" strokeWidth={2.6} strokeLinecap="round" />
        </>
      );
    case 'db':
      return (
        <>
          <path d="M-28 -21V21C-28 27-15 31 0 31S28 27 28 21V-21Z" fill="var(--face)" />
          <path d="M6 -21V30.7C19 29.8 28 26 28 21V-21Z" fill="var(--shade)" />
          <ellipse cy={-21} rx={28} ry={10} fill="#fff" />
          <ellipse cy={-21} rx={28} ry={10} fill="none" stroke="var(--shade)" strokeWidth={1.5} />
          <path d="M-28 -5C-28 1-15 5 0 5S28 1 28 -5M-28 9C-28 15-15 19 0 19S28 15 28 9" fill="none" stroke="var(--deep)" strokeWidth={2} />
        </>
      );
    case 'docs':
      return (
        <>
          <rect x={-10} y={-31} width={36} height={46} rx={4} fill="var(--deep)" transform="rotate(8)" />
          <rect x={-17} y={-29} width={37} height={48} rx={4} fill="var(--shade)" transform="rotate(3)" />
          <path d="M-26 -22A4 4 0 0 1-22 -26H2L14 -14V26A4 4 0 0 1 10 30H-22A4 4 0 0 1-26 26Z" fill="var(--face)" />
          <path d="M2 -26V-18A4 4 0 0 0 6 -14H14Z" fill="var(--deep)" />
          <path d="M-18 -6H6M-18 2H6M-18 10H6M-18 18H-6" stroke="var(--field-ink)" strokeWidth={2.4} strokeLinecap="round" />
        </>
      );
    case 'index':
      return (
        <>
          <rect x={-31} y={-29} width={62} height={58} rx={11} fill="var(--deep)" />
          <path d="M-31 -18A11 11 0 0 1-20 -29H20A11 11 0 0 1 31 -18V-14L-31 20Z" fill="#fff" opacity={0.1} />
          <path d="M3 1 -10 -12M3 1 16 -9M3 1 9 16" stroke="#fff" strokeWidth={1.8} />
          <g fill="var(--shade)">
            <circle cx={-19} cy={4} r={3} />
            <circle cx={-12} cy={17} r={3} />
            <circle cx={22} cy={8} r={3} />
            <circle cx={3} cy={-19} r={3} />
          </g>
          <g fill="#fff">
            <circle cx={-10} cy={-12} r={4} />
            <circle cx={16} cy={-9} r={4} />
            <circle cx={9} cy={16} r={4} />
            <circle cx={3} cy={1} r={6} />
          </g>
        </>
      );
    case 'llm':
      return (
        <>
          <path
            d="M-15 -34V34M0 -34V34M15 -34V34M-34 -15H34M-34 0H34M-34 15H34"
            stroke="var(--deep)"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <rect x={-27} y={-27} width={54} height={54} rx={9} fill="var(--face)" />
          <path d="M-27 18V13H27V18A9 9 0 0 1 18 27H-18A9 9 0 0 1-27 18Z" fill="var(--shade)" />
          <path d="M-17 -13H15M-17 -3H7" stroke="var(--field-ink)" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M-17 7H-3" stroke="var(--field-ink)" strokeWidth={3.4} strokeLinecap="round" />
          <rect x={3} y={2.5} width={4.5} height={9} rx={1} fill="var(--deep)" />
        </>
      );
  }
};

export default SceneGlyph;
