const TRACK = 'M90 175 H390 C465 175 480 112 425 98 C372 85 372 42 310 42 H130 C55 42 105 96 68 112 C15 134 30 175 90 175 Z';

const STOPS = [
    { x: 130, y: 175, name: 'Idea' },
    { x: 330, y: 175, name: 'Design' },
    { x: 300, y: 42, name: 'Build' },
    { x: 145, y: 42, name: 'Launch' },
];

/** A small race circuit: one lap takes a project from idea to launch. */
export default function Circuit() {
    return (
        <svg className="circuit" viewBox="10 0 470 218" role="img" aria-label="Race track with four stops: idea, design, build, launch">
            <path className="circuit__edge" d={TRACK} />
            <path className="circuit__road" d={TRACK} />
            <path className="circuit__centre" d={TRACK} />
            {STOPS.map(({ x, y, name }) => (
                <g key={name}>
                    <path className="circuit__stop" d={`M${x} ${y - 8} v16`} />
                    <text x={x} y={y > 100 ? 210 : 20} textAnchor="middle">{name}</text>
                </g>
            ))}
            <g className="circuit__car" style={{ offsetPath: `path('${TRACK}')` }}>
                <rect x="-13" y="-7" width="26" height="14" rx="4" />
                <path d="M3 -5 v10 M-7 -5 v10" />
            </g>
        </svg>
    );
}
