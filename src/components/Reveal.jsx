import { useEffect, useRef } from 'react';

/** Eases its content in the first time it scrolls into view. Styling lives under .reveal in index.css. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            el.dataset.in = '';
            observer.disconnect();
        }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return <Tag ref={ref} className={`reveal ${className}`.trim()} style={{ ...style, '--d': `${delay}ms` }} {...rest}>{children}</Tag>;
}
