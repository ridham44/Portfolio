import { useEffect, useState } from 'react';

const IST_OFFSET = 5.5 * 60 * 60 * 1000;
const timeText = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });
const dayText = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });

/** A live clock showing the time where I am. */
export default function LocalTime() {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const seconds = Math.floor((now + IST_OFFSET) / 1000) % 86400;
    const hand = (degrees, length, className) => (
        <path className={className} d={`M50 50 V${50 - length}`} transform={`rotate(${degrees} 50 50)`} />
    );

    return (
        <>
            <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="47" />
                {Array.from({ length: 12 }, (_, i) => (
                    <path key={i} d={`M50 7 V${i % 3 ? 11 : 15}`} transform={`rotate(${i * 30} 50 50)`} />
                ))}
                {hand((seconds / 120) % 360, 23, 'clock__hour')}
                {hand((seconds / 10) % 360, 33, 'clock__minute')}
                {hand((seconds % 60) * 6, 37, 'clock__second')}
                <circle className="clock__pin" cx="50" cy="50" r="2.5" />
            </svg>
            <div>
                <p className="note">My local time</p>
                <p className="clock__time">{timeText.format(now)}</p>
                <p className="note">{dayText.format(now)}</p>
            </div>
        </>
    );
}
