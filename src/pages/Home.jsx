import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { personalInfo, experience, projects } from '../data/resumeData'
import ProjectSheet from '../components/ProjectSheet'
import SkillIcon from '../components/SkillIcon'
import portrait from '../assets/portrait.webp'
import resumePdf from '../assets/RidhamPatelResume.pdf'

const stack = ['Python', 'React', 'Next.js', 'Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Docker']
const iconFor = { MongoDB: 'NoSQL' }
const selected = projects.slice(0, 3)

export default function Home() {
  const job = experience[0]

  return (
    <>
      <section className="hero">
        <div className="wrap hero__copy">
          <h1>
            <span className="signature" role="img" aria-label={personalInfo.name} />
            <span className="hero__line">I build AI voice agents and the full‑stack products around them.</span>
          </h1>
          <p className="hero__lead">
            {job.title} at {job.company}, based in Ahmedabad, India. I work across Python, React and Node.js,
            from the model and the API to the screen people use.
          </p>
          <div className="actions">
            <Link to="/projects" className="btn btn--solid">See projects <ArrowRight size={17} /></Link>
            <a href={resumePdf} download="Ridham-Patel-Resume.pdf" className="btn">Download CV <Download size={17} /></a>
          </div>
          <div className="sheet hero__photo"><img src={portrait} alt="Ridham Patel" width="450" height="562" /></div>
          <pre className="hero__code" aria-hidden="true">{`while (learning) {
  build();
  improve();
  explore();
}`}</pre>
        </div>
        <div className="scene" role="img" aria-label="Ink drawing of a sports car numbered 44 in front of mountains and a globe" />
      </section>

      <section className="wrap stack" aria-label="Main technologies">
        <ul>
          {stack.map((name) => (
            <li key={name}><SkillIcon name={iconFor[name] ?? name} size={32} /><span>{name}</span></li>
          ))}
        </ul>
      </section>

      <section className="wrap section">
        <div className="section__head">
          <h2>Selected projects</h2>
          <Link to="/projects" className="text-link">All {projects.length} projects <ArrowRight size={16} /></Link>
        </div>
        <div className="sheets">
          {selected.map((p) => <ProjectSheet key={p.id} project={p} number={projects.indexOf(p) + 1} />)}
        </div>
      </section>

      <section className="wrap section">
        <div className="sheet closing">
          <h2>Have something worth building?</h2>
          <p>Tell me what you need and I’ll get back to you by email.</p>
          <Link to="/contact" className="btn btn--solid">Get in touch <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  )
}
