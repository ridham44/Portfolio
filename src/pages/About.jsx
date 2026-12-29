import { ArrowUpRight } from 'lucide-react';
import { education, experience, personalInfo, skillGroups } from '../data/resumeData';
import { certificates } from '../data/certificate';
import { issuerLogos, tonalIssuers } from '../data/issuerLogos';
import Reveal from '../components/Reveal';
import AskMe from '../components/AskMe';
import SkillIcon from '../components/SkillIcon';
import webearlLogo from '../assets/webearl logo.png';
import chplLogo from '../assets/chpl logo.png';
import ljLogo from '../assets/Lj unvi logo.png';
import bestSchoolLogo from '../assets/best-high-school.webp';
import work24Logo from '../assets/worktwofour_logo.jpg';
import artOPrintLogo from '../assets/art o print.jpg';

const LOGOS = {
    'WebEarl Technologies': webearlLogo,
    'Communities Heritage Limited (CHL Group)': chplLogo,
    'LJ Institute of Engineering and Technology, LJ University': ljLogo,
    'Best High School, Ahmedabad': bestSchoolLogo,
    Work24: work24Logo,
    'Art O Print': artOPrintLogo,
};

const Logo = ({ name }) => (LOGOS[name] ? <img className="logo" src={LOGOS[name]} alt="" /> : null);

// "BookBuzz: Built APIs…" → bold project name, then the text.
function Point({ text }) {
    const m = text.match(/^([A-Z][\w ]{2,28}): (.+)$/);
    return <li>{m ? <><strong>{m[1]}.</strong> {m[2]}</> : text}</li>;
}

export default function About() {
    return (
        <div className="wrap page">
            <div className="about__top">
                <Reveal as="header">
                    <h1>About me</h1>
                    <p className="lead">{personalInfo.bio}</p>
                </Reveal>
                <Reveal as="aside" className="sheet voice" delay={150} aria-label="Ask my AI about me"><AskMe /></Reveal>
            </div>

            <section className="section">
                <h2>Experience</h2>
                <ol className="timeline">
                    {experience.map((job) => (
                        <Reveal as="li" key={job.company} className={job.current ? 'is-current' : ''}>
                            <p className="timeline__when note">{job.period}</p>
                            <div>
                                <div className="timeline__head">
                                    <Logo name={job.company} />
                                    <div><h3>{job.title}</h3><p>{job.company}</p></div>
                                </div>
                                <ul className="points">{job.points.map((pt) => <Point key={pt} text={pt} />)}</ul>
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </section>

            <section className="section">
                <h2>Skills</h2>
                {skillGroups.map((g) => (
                    <Reveal key={g.category} className="skills stagger">
                        <h3>{g.category}</h3>
                        <ul>{g.skills.map((s, i) => <li key={s} style={{ '--i': i }}><SkillIcon name={s} size={26} /><span>{s}</span></li>)}</ul>
                    </Reveal>
                ))}
            </section>

            <section className="section">
                <h2>Education</h2>
                {education.map((edu) => (
                    <Reveal key={edu.degree} className="sheet edu">
                        <Logo name={edu.institution} />
                        <div><h3>{edu.degree}</h3><p>{edu.institution}</p><p className="note">{edu.period}</p></div>
                        {edu.gpa && <p className="edu__gpa"><strong>{edu.gpa.split(' ')[0]}</strong> CGPA out of 10</p>}
                    </Reveal>
                ))}
            </section>

            <section className="section">
                <h2>Certificates</h2>
                <ul className="certs">
                    {certificates.map((c, i) => (
                        <Reveal as="li" key={c.name} delay={(i % 2) * 70}>
                            <a href={c.link} target="_blank" rel="noopener noreferrer">
                                <span className={`certs__logo ${tonalIssuers.has(c.issuer) ? 'is-tonal' : ''}`}><img src={issuerLogos[c.issuer]} alt="" width="50" height="30" loading="lazy" /></span>
                                <span className="certs__text"><strong>{c.name}</strong><span>{c.issuer}</span></span>
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </a>
                        </Reveal>
                    ))}
                </ul>
            </section>
        </div>
    );
}
