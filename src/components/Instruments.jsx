// Skeleton watch parts, shared by the clock and the build gauge.

const range = (n) => Array.from({ length: n }, (_, i) => i);
const polar = (deg, r) => {
    const a = (deg * Math.PI) / 180;
    return [+(Math.sin(a) * r).toFixed(2), +(-Math.cos(a) * r).toFixed(2)];
};

// Outline of a toothed wheel of radius r, centred on 0,0.
const gearPath = (r, teeth, depth) => {
    const step = 360 / teeth;
    const points = range(teeth).flatMap((i) => [[0, r - depth], [0.22, r], [0.5, r], [0.72, r - depth]].map(([t, radius]) => polar((i + t) * step, radius)));
    return `M${points.map((p) => p.join(' ')).join('L')}Z`;
};

export function Gear({ x = 0, y = 0, r, teeth, seconds, reverse = false }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <g className="gear" style={{ '--turn': `${seconds}s`, '--way': reverse ? 'reverse' : 'normal' }}>
                <path className="gear__rim" fillRule="evenodd" d={`${gearPath(r, teeth, r * 0.16)}M0 ${-r * 0.62}a${r * 0.62} ${r * 0.62} 0 1 0 .01 0Z`} />
                {range(5).map((i) => <path key={i} className="gear__spoke" d={`M0 0V${-r * 0.66}`} transform={`rotate(${i * 72})`} />)}
            </g>
            <circle className="gear__jewel" r={r * 0.17} />
        </g>
    );
}

export const Ticks = ({ angles, from, to, major = () => false }) => angles.map((a, i) => (
    <path key={a} className={major(i) ? 'dial__tick is-major' : 'dial__tick'} d={`M0 ${-from}V${-to}`} transform={`rotate(${a})`} />
));

export const Label = ({ angle, r, children }) => {
    const [x, y] = polar(angle, r);
    return <text x={x} y={y} dy="0.35em" textAnchor="middle">{children}</text>;
};

// The outer group holds the reading; the inner one sweeps up from rest when the panel appears.
export const Needle = ({ angle, className = '', d }) => (
    <g transform={`rotate(${angle})`}><path className={`needle ${className}`} d={d} /></g>
);
