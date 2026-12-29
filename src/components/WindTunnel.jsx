import car from '../assets/blueprint/car.webp';
import front from '../assets/blueprint/wheel-front.webp';
import rear from '../assets/blueprint/wheel-rear.webp';

const FLOOR = 370;
// Places the car artwork: its pixels are scaled by S, with the tyres on the floor.
const S = 0.79;
const CAR = { x: 185, y: FLOOR - 178 * S };
const WHEELS = [
    { src: front, x: 159, y: 132, r: 37 },
    { src: rear, x: 606, y: 123, r: 46 },
];

// Height of the car's outline above the floor, left to right: nose, bonnet, roof, wing, wake.
const OUTLINE = [[-60, 0], [140, 0], [195, 30], [255, 72], [327, 104], [400, 112], [465, 132], [555, 150], [650, 148], [715, 138], [800, 152], [880, 118], [1060, 80]];

const heightAt = (x) => {
    const i = Math.max(1, OUTLINE.findIndex(([px]) => px >= x));
    const [[x0, y0], [x1, y1]] = [OUTLINE[i - 1], OUTLINE[i]];
    return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
};
const smoothHeightAt = (x) => [-40, -20, 0, 20, 40].reduce((sum, dx) => sum + heightAt(x + dx), 0) / 5;

// A streamline that starts `h` above the floor. Far lines barely bend; near ones follow the body.
const streamline = (h) => {
    const points = [];
    for (let x = 20; x <= 980; x += 16) points.push(`${x} ${(FLOOR - Math.hypot(h, smoothHeightAt(x) + 5)).toFixed(1)}`);
    return `M${points.join('L')}`;
};
const AIR = [22, 62, 102, 142, 182, 222, 262, 302].map((h, i) => ({ d: streamline(h), speed: `${(0.95 + ((i * 5) % 4) * 0.13).toFixed(2)}s` }));

// Unsettled air behind the car: a wave that widens as it leaves.
const wake = (y, phase) => {
    const points = [];
    for (let x = 812; x <= 980; x += 6) points.push(`${x} ${(y + Math.sin((x - 812) / 17 + phase) * (3 + (x - 812) / 16)).toFixed(1)}`);
    return `M${points.join('L')}`;
};
const WAKE = [wake(275, 0), wake(308, 2), wake(340, 4)];

/** My car in a wind tunnel, with the air flowing over it. */
export default function WindTunnel() {
    return (
        <svg className="tunnel" viewBox="0 0 1000 400" role="img" aria-label="Sports car in a wind tunnel with air flowing over it">
            <path className="tunnel__wall" d={`M4 24H996M4 ${FLOOR}H996`} />
            <path className="tunnel__belt" d="M4 386H996" />
            <path className="tunnel__grille" d="M6 36V358M14 36V358M986 36V358M994 36V358" />
            {AIR.map(({ d, speed }) => (
                <g key={d}>
                    <path className="tunnel__guide" d={d} />
                    <path className="tunnel__air" d={d} pathLength="100" style={{ '--speed': speed }} />
                </g>
            ))}
            {WAKE.map((d) => <path key={d} className="tunnel__wake" d={d} pathLength="100" style={{ '--speed': '0.7s' }} />)}
            <image href={car} x={CAR.x} y={CAR.y} width={785 * S} height={182 * S} />
            {WHEELS.map(({ src, x, y, r }) => (
                <g key={src} transform={`translate(${CAR.x + x * S} ${CAR.y + y * S})`}>
                    <image className="gear" style={{ '--turn': '0.9s', '--way': 'reverse' }} href={src} x={-r * S} y={-r * S} width={2 * r * S} height={2 * r * S} />
                </g>
            ))}
        </svg>
    );
}
