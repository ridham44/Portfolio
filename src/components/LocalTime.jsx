import { useEffect, useState } from 'react';

const IST_OFFSET = 5.5 * 60 * 60 * 1000;
const timeText = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });
const dayText = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const dayAngle = (i) => -135 + i * 45;
const dateAngle = (d) => -150 + (d - 1) * 10;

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

function Gear({ x = 0, y = 0, r, teeth, seconds, reverse = false }) {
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

const Ticks = ({ angles, from, to, major = () => false }) => angles.map((a, i) => (
    <path key={a} className={major(i) ? 'dial__tick is-major' : 'dial__tick'} d={`M0 ${-from}V${-to}`} transform={`rotate(${a})`} />
));

const Label = ({ angle, r, children }) => {
    const [x, y] = polar(angle, r);
    return <text x={x} y={y} dy="0.35em" textAnchor="middle">{children}</text>;
};

// The outer group holds the reading; the inner one sweeps up from rest when the panel appears.
const Needle = ({ angle, className = '', d }) => (
    <g transform={`rotate(${angle})`}><path className={`needle ${className}`} d={d} /></g>
);

const Housing = () => (
    <>
        <path d="M96 128 238 28h144l142 100 40 150-164 24H220L56 278Z" />
        <circle cx="310" cy="156" r="150" />
        <circle cx="97" cy="212" r="94" />
        <circle cx="523" cy="212" r="94" />
    </>
);

/** Skeleton instrument cluster showing the day, time and date where I am. */
export default function LocalTime() {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Shifted by the IST offset, so the UTC getters return Indian time.
    const ist = new Date(now + IST_OFFSET);
    const s = ist.getUTCSeconds();
    const m = ist.getUTCMinutes() + s / 60;
    const h = (ist.getUTCHours() % 12) + m / 60;

    return (
        <>
            <svg className="cluster" viewBox="0 0 620 312" aria-hidden="true">
                <defs>
                    <linearGradient id="cluster-metal" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#ffffff" />
                        <stop offset="0.45" stopColor="#c9c9c6" />
                        <stop offset="0.6" stopColor="#f4f4f2" />
                        <stop offset="1" stopColor="#a5a5a1" />
                    </linearGradient>
                </defs>
                <g className="cluster__edge"><Housing /></g>
                <g fill="url(#cluster-metal)"><Housing /></g>
                <path className="cluster__cutout" d="M131 116 169 90 156 134ZM489 116 451 90 464 134Z" />

                {/* Day */}
                <g transform="translate(97 212)">
                    <circle className="dial" r="86" />
                    <circle className="dial__well" r="42" />
                    <Gear x={-13} y={9} r={25} teeth={16} seconds={24} />
                    <Gear x={19} y={-14} r={17} teeth={11} seconds={16.5} reverse />
                    <Ticks angles={DAYS.map((_, i) => dayAngle(i))} from={84} to={77} major={() => true} />
                    {DAYS.map((d, i) => <Label key={d} angle={dayAngle(i)} r={61}>{d}</Label>)}
                    <text className="dial__name" y="69" textAnchor="middle">DAY</text>
                    <Needle angle={dayAngle((ist.getUTCDay() + 6) % 7)} d="M-3 12 -1 -45H1L3 12Z" />
                    <circle className="dial__hub" r="6" />
                </g>

                {/* Date */}
                <g transform="translate(523 212)">
                    <circle className="dial" r="86" />
                    <circle className="dial__well" r="42" />
                    <Gear x={13} y={9} r={25} teeth={16} seconds={24} reverse />
                    <Gear x={-19} y={-14} r={17} teeth={11} seconds={16.5} />
                    <Ticks angles={range(31).map((i) => dateAngle(i + 1))} from={84} to={78} major={(i) => i % 5 === 0} />
                    {[1, 6, 11, 16, 21, 26, 31].map((d) => <Label key={d} angle={dateAngle(d)} r={61}>{d}</Label>)}
                    <text className="dial__name" y="74" textAnchor="middle">DATE</text>
                    <Needle angle={dateAngle(ist.getUTCDate())} d="M-3 12 -1 -45H1L3 12Z" />
                    <circle className="dial__hub" r="6" />
                </g>

                {/* Time */}
                <g transform="translate(310 156)">
                    <circle className="dial" r="140" />
                    <circle className="dial__well" r="94" />
                    {[45, 135, 225, 315].map((a) => <path key={a} className="dial__bridge" d="M-7 0 -4 -94H4L7 0Z" transform={`rotate(${a})`} />)}
                    <Gear x={-46} y={-14} r={33} teeth={20} seconds={30} />
                    <Gear x={44} y={-20} r={30} teeth={18} seconds={27} reverse />
                    <Gear x={0} y={-58} r={24} teeth={15} seconds={22} reverse />
                    {/* Tourbillon: the cage turns once a minute, the balance swings inside it. */}
                    <g transform="translate(0 52)">
                        <circle className="cage__ring" r="36" />
                        <g className="gear" style={{ '--turn': '60s', '--way': 'normal' }}>
                            {[0, 120, 240].map((a) => <path key={a} className="cage__arm" d="M0 0C10 -10 8 -24 0 -35" transform={`rotate(${a})`} />)}
                        </g>
                        <g className="balance">
                            <circle className="cage__balance" r="21" />
                            <path className="cage__balance" d="M-21 0H21" />
                        </g>
                        <circle className="gear__jewel" r="5" />
                    </g>
                    <Ticks angles={range(60).map((i) => i * 6)} from={137} to={130} major={(i) => i % 5 === 0} />
                    {range(12).map((i) => <Label key={i} angle={(i + 1) * 30} r={112}>{i + 1}</Label>)}
                    <g className="dial__hands">
                        <Needle angle={h * 30} d="M-6 16 -4 -66 0 -76 4 -66 6 16Z" />
                        <Needle angle={m * 6} d="M-4.500 20 -2.500 -108 0 -122 2.500 -108 4.500 20Z" />
                        <Needle angle={s * 6} className="needle--second" d="M-1 32V-128H1V32Z" />
                    </g>
                    <circle className="dial__hub" r="9" />
                </g>
            </svg>
            <div className="clock__text">
                <p className="clock__time">{timeText.format(now)} <abbr title="India Standard Time">IST</abbr></p>
                <p className="note">My local time, {dayText.format(now)}</p>
            </div>
        </>
    );
}
