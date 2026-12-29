import { ArrowUpRight } from 'lucide-react';
import { education, experience, personalInfo, skillGroups } from '../data/resumeData';
import { certificates } from '../data/certificate';
import SkillIcon from '../components/SkillIcon';
import photo from '../assets/Myprofileimg.jpg';
import webearlLogo from '../assets/webearl logo.png';
import chplLogo from '../assets/chpl logo.png';
import ljLogo from '../assets/Lj unvi logo.png';
import work24Logo from '../assets/worktwofour_logo.jpg';
import artOPrintLogo from '../assets/art o print.jpg';

const LOGOS = {
    'WebEarl Technologies': webearlLogo,
    'Communities Heritage Limited (CHL Group)': chplLogo,
    'LJ Institute of Engineering and Technology, LJ University': ljLogo,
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
            <header className="intro">
                <div>
                    <h1>About me</h1>
                    <p className="lead">{personalInfo.bio}</p>
                </div>
                <div className="sheet intro__photo"><img src={photo} alt="Ridham Patel" /></div>
            </header>

            <section className="section">
                <h2>Experience</h2>
                <ol className="timeline">
                    {experience.map((job) => (
                        <li key={job.company} className={job.current ? 'is-current' : ''}>
                            <p className="timeline__when note">{job.period}</p>
                            <div>
                                <div className="timeline__head">
                                    <Logo name={job.company} />
                                    <div><h3>{job.title}</h3><p>{job.company}</p></div>
                                </div>
                                <ul className="points">{job.points.map((pt) => <Point key={pt} text={pt} />)}</ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="section">
                <h2>Skills</h2>
                {skillGroups.map((g) => (
                    <div key={g.category} className="skills">
                        <h3>{g.category}</h3>
                        <ul>{g.skills.map((s) => <li key={s}><SkillIcon name={s} size={26} /><span>{s}</span></li>)}</ul>
                    </div>
                ))}
            </section>

            <section className="section">
                <h2>Education</h2>
                {education.map((edu) => (
                    <div key={edu.degree} className="sheet edu">
                        <Logo name={edu.institution} />
                        <div><h3>{edu.degree}</h3><p>{edu.institution}</p><p className="note">{edu.period}</p></div>
                        <p className="edu__gpa"><strong>{edu.gpa.split(' ')[0]}</strong> CGPA out of 10</p>
                    </div>
                ))}
            </section>

            <section className="section">
                <h2>Certificates</h2>
                <ul className="certs">
                    {certificates.map((c) => (
                        <li key={c.name}>
                            <a href={c.link} target="_blank" rel="noopener noreferrer">
                                <span><strong>{c.name}</strong><span>{c.issuer}</span></span>
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
