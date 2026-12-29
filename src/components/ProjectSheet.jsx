import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { projectImages } from '../data/projectImages';

const splitTitle = (title) => {
    const [name, ...rest] = title.split(' — ');
    return { name, kind: rest.join(' — ') };
};

/** One project drawn as a numbered drawing sheet. */
export default function ProjectSheet({ project, number }) {
    const [open, setOpen] = useState(false);
    const { name, kind } = splitTitle(project.title);
    const image = projectImages[project.id];
    const detailsId = `project-${project.id}-details`;

    return (
        <article className="sheet project">
            <div className="project__figure">
                {image ? (
                    <img src={image} alt={`${name} home page`} width="960" height="600" loading="lazy" />
                ) : (
                    <div className="project__plan" aria-hidden="true"><span>{name}</span></div>
                )}
            </div>
            <div className="project__body">
                <p className="note">Sheet {String(number).padStart(2, '0')}</p>
                <h3>{name}</h3>
                {kind && <p className="project__kind">{kind}</p>}
                <p className="project__text">{project.description}</p>
                {open && <p id={detailsId} className="project__text project__details">{project.details}</p>}
                <button type="button" className="text-btn" aria-expanded={open} aria-controls={open ? detailsId : undefined} onClick={() => setOpen((v) => !v)}>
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
        </article>
    );
}
