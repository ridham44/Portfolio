import { useEffect, useRef } from 'react';
import front from '../assets/blueprint/wheel-front.webp';
import rear from '../assets/blueprint/wheel-rear.webp';

/** The ink drawing. The wheels are separate layers: they spin down on load, then roll with the scroll. */
export default function Scene() {
    const ref = useRef(null);

    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let frame = 0;
        const roll = () => {
            frame = 0;
            // The car faces left, so its wheels turn anticlockwise as it moves forward.
            ref.current?.style.setProperty('--roll', `${-window.scrollY * 0.6}deg`);
        };
        const onScroll = () => { frame ||= requestAnimationFrame(roll); };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={ref} className="scene" role="img" aria-label="Ink drawing of a sports car numbered 44 in front of mountains and a globe">
            <div className="scene__ink" />
            <img className="wheel wheel--front" src={front} alt="" />
            <img className="wheel wheel--rear" src={rear} alt="" />
        </div>
    );
}
