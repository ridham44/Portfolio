import { useRef, useState } from 'react';
import { projects, filterTags, PROJECTS_PER_PAGE } from '../data/resumeData';
import Reveal from '../components/Reveal';
import ProjectSheet from '../components/ProjectSheet';
import GithubSection from '../components/Github';

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [page, setPage] = useState(1);
    const listRef = useRef(null);

    const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.tags.includes(activeFilter));
    const pageCount = Math.ceil(filtered.length / PROJECTS_PER_PAGE);
    const visible = filtered.slice((page - 1) * PROJECTS_PER_PAGE, page * PROJECTS_PER_PAGE);

    const changeFilter = (tag) => {
        setActiveFilter(tag);
        setPage(1);
    };

    const changePage = (next) => {
        setPage(next);
        listRef.current?.scrollIntoView({ block: 'start' });
    };

    return (
        <div className="wrap page">
            <Reveal as="header">
                <h1>Projects</h1>
                <p className="lead">AI products, full-stack platforms and websites. The main ones come first.</p>
            </Reveal>

            <GithubSection />

            <Reveal className="filters" role="group" aria-label="Filter projects">
                {filterTags.map((tag) => (
                    <button key={tag} type="button" aria-pressed={activeFilter === tag} onClick={() => changeFilter(tag)}>{tag}</button>
                ))}
            </Reveal>

            {/* A new key per view replays the entrance when the filter or page changes. */}
            <div ref={listRef} key={`${activeFilter}-${page}`} className="sheets sheets--list">
                {visible.map((p, i) => <ProjectSheet key={p.id} delay={(i % 3) * 90} project={p} number={projects.indexOf(p) + 1} />)}
            </div>

            {pageCount > 1 && (
                <nav className="pager" aria-label="Project pages">
                    <button type="button" disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
                    {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                        <button key={n} type="button" aria-label={`Page ${n}`} aria-current={page === n ? 'page' : undefined} onClick={() => changePage(n)}>{n}</button>
                    ))}
                    <button type="button" disabled={page === pageCount} onClick={() => changePage(page + 1)}>Next</button>
                </nav>
            )}
        </div>
    );
}
