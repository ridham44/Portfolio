import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import Reveal from './Reveal';
import { projectLogos } from '../data/projectLogos';

const splitTitle = (title) => {
    const [name, ...rest] = title.split(' — ');
    return { name, kind: rest.join(' — ') };
};

/** One project drawn as a numbered drawing sheet. */
export default function ProjectSheet({ project, number, delay = 0 }) {
    const [open, setOpen] = useState(false);
    const { name, kind } = splitTitle(project.title);
    const logo = projectLogos[project.id];
    const detailsId = `project-${project.id}-details`;

    return (
        <Reveal as="article" className="sheet project" delay={delay}>
            <div className="project__figure">
                {logo ? (
                    <img src={logo} alt={`${name} logo`} width="640" height="400" loading="lazy" />
                ) : (
                    <div className="project__plan" aria-hidden="true"><span>{name}</span></div>
                )}
            </div>
            <div className="project__body">
                <p className="note">Sheet {String(number).padStart(2, '0')}</p>
                <h3>{name}</h3>
                {kind && <p className="project__kind">{kind}</p>}
                <p className="project__text">{project.description}</p>
                <div id={detailsId} className={`fold ${open ? 'is-open' : ''}`} inert={!open}>
                    <div><p className="project__text project__details">{project.details}</p></div>
                </div>
                <button type="button" className="text-btn" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen((v) => !v)}>
                    {open ? <Minus size={15} /> : <Plus size={15} />} {open ? 'Less detail' : 'More detail'}
                </button>
                <p className="project__tech">{project.tech.join(', ')}</p>
                {(project.live || project.github) && (
                    <div className="project__links">
                        {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${name} live site`}>Live site <ArrowUpRight size={15} /></a>}
                        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${name} code on GitHub`}>Code <ArrowUpRight size={15} /></a>}
                    </div>
                )}
            </div>
        </Reveal>
    );
}
