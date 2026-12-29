import { useEffect, useRef, useState } from 'react';

const DURATION = 900;

/** Counts from 0 to `value` once it is on screen. */
export default function CountUp({ value }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(0);

    useEffect(() => {
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = 0;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const tick = (now) => {
                const t = still ? 1 : Math.min(Math.max(now - start, 0) / DURATION, 1);
                setShown(Math.round(value * (1 - (1 - t) ** 3)));
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        });
        observer.observe(ref.current);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value]);

    return <strong ref={ref}>{shown}</strong>;
}
