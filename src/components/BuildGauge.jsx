import car from '../assets/blueprint/car.webp';
import front from '../assets/blueprint/wheel-front.webp';
import rear from '../assets/blueprint/wheel-rear.webp';
import { Gear, Ticks } from './Instruments';

const FLOOR = 470;
const STAGES = ['IDEA', 'DESIGN', 'BUILD', 'LAUNCH'];

// Places the car artwork: its pixels are scaled by S, with the tyres on the floor.
const S = 0.79;
const X = 190;
const Y = FLOOR - 178 * S;
const WHEELS = [
    { src: front, x: X + 159 * S, y: Y + 132 * S, r: 37 * S },
    { src: rear, x: X + 606 * S, y: Y + 123 * S, r: 46 * S },
];

// The car's outline, traced from the artwork.
const OUTLINE = [[10, 171], [25, 157], [41, 141], [57, 127], [85, 107], [115, 87], [145, 74], [180, 67], [215, 67], [245, 59], [285, 46], [315, 34], [340, 25], [375, 17], [415, 12], [455, 8], [495, 8], [535, 15], [575, 22], [615, 30], [645, 34], [675, 27], [715, 19], [779, 9], [755, 40], [756, 49], [729, 64], [750, 78], [760, 100], [769, 115], [774, 135], [766, 162], [755, 167], [695, 170]];
const outline = (shift = 0) => `M${OUTLINE.map(([x, y], i) => `${(X + x * S + Math.sin(i * 2.1) * shift).toFixed(1)} ${(Y + y * S + Math.cos(i * 1.7) * shift).toFixed(1)}`).join('L')}Z`;
const SKETCH = [outline(), outline(4), ...WHEELS.map(({ x, y, r }) => `M${x} ${y - r - 6}a${r + 6} ${r + 6} 0 1 0 .1 0Z`)];

// A product has the same parts: what people see, what thinks, and what drives it.
const PARTS = [
    { name: 'Frontend', x: 316, y: 282, to: [262, 395] },
    { name: 'AI', x: 500, y: 226, to: [478, 352] },
    { name: 'Backend', x: 712, y: 282, to: [676, 372] },
];

/** A gauge that follows my car from sketch, to plan, to machine, to the road. */
export default function BuildGauge() {
    return (
        <svg className="build" viewBox="50 20 900 466" role="img" aria-label="Gauge showing a car go through four stages: idea, design, build and launch">
            <path className="build__ring" d={`M105 ${FLOOR}A395 395 0 0 1 895 ${FLOOR}`} />
            <path className="build__progress" d={`M160 ${FLOOR}A340 340 0 0 1 840 ${FLOOR}`} pathLength="1" strokeDasharray="1" />
            <g transform={`translate(500 ${FLOOR})`}>
                <Ticks angles={Array.from({ length: 37 }, (_, i) => i * 5 - 90)} from={437} to={424} major={(i) => i % 9 === 0} />
                {STAGES.map((name, i) => (
                    <text key={name} className="build__stage" style={{ '--i': i }} y="-383" textAnchor="middle" transform={`rotate(${i * 45 - 67.5})`}>{name}</text>
                ))}
            </g>

            <g className="build__gears">
                <Gear x={382} y={262} r={60} teeth={20} seconds={10} reverse />
                <Gear x={500} y={222} r={70} teeth={23} seconds={11.5} />
                <Gear x={618} y={262} r={60} teeth={20} seconds={10} reverse />
            </g>

            <g transform={`translate(500 ${FLOOR})`}>
                <g className="build__needle" style={{ transform: 'rotate(67.5deg)' }}><path className="needle" d="M-8 -14 -3 -318 0 -334 3 -318 8 -14Z" /></g>
                <path d="M-24 0A24 24 0 0 1 24 0Z" />
            </g>

            <path className="build__speed" d="M70 340H930M70 385H930M70 430H930" />

            {SKETCH.map((d) => <path key={d} className="build__sketch" d={d} pathLength="1" />)}

            <g className="build__plan">
                {WHEELS.map(({ src, x, y, r }) => (
                    <path key={src} className="is-dash" d={`M${x - r - 18} ${y}h${2 * r + 36}M${x} ${y - r - 18}v${2 * r + 30}`} />
                ))}
                {PARTS.map(({ name, x, y, to }) => (
                    <g key={name}>
                        <text x={x} y={y} textAnchor="middle">{name}</text>
                        <path d={`M${x} ${y + 11}L${to[0]} ${to[1]}`} />
                        <circle cx={to[0]} cy={to[1]} r="5" />
                    </g>
                ))}
            </g>

            <g className="build__car">
                <image className="build__ink" href={car} x={X} y={Y} width={785 * S} height={182 * S} />
                {WHEELS.map(({ src, x, y, r }) => (
                    <g key={src} transform={`translate(${x} ${y})`}>
                        <image className="build__wheel" href={src} x={-r} y={-r} width={2 * r} height={2 * r} />
                    </g>
                ))}
            </g>
            <path className="build__scan" d={`M${X} ${Y - 14}V${FLOOR}`} />
            <path className="build__floor" d={`M50 ${FLOOR + 1.5}H950`} />
        </svg>
    );
}
