import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { personalInfo, experience, projects } from '../data/resumeData'
import BuildGauge from '../components/BuildGauge'
import Reveal from '../components/Reveal'
import Scene from '../components/Scene'
import ProjectSheet from '../components/ProjectSheet'
import SkillIcon from '../components/SkillIcon'
import portrait from '../assets/portrait.webp'
import portraitTall from '../assets/portrait-tall.webp'
import resumePdf from '../assets/RidhamPatelResume.pdf'

const headline = 'I build AI voice agents and the full‑stack products around them.'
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
            <span className="hero__line">
              {headline.split(' ').map((word, i) => <span key={i} style={{ '--i': i }}>{word} </span>)}
            </span>
          </h1>
          <p className="hero__lead">
            {job.title} at {job.company}, based in Ahmedabad, India. I work across Python, React and Node.js,
            from the model and the API to the screen people use.
          </p>
          <div className="actions">
            <Link to="/projects" className="btn btn--solid">See projects <ArrowRight size={17} /></Link>
            <a href={resumePdf} download="Ridham-Patel-Resume.pdf" className="btn">Download CV <Download size={17} /></a>
          </div>
          <div className="hero__side">
            <picture className="sheet hero__photo">
              <source media="(max-width: 720px)" srcSet={portrait} />
              <img src={portraitTall} alt="Ridham Patel" width="400" height="600" />
            </picture>
            <pre className="hero__code" aria-hidden="true">{`while (learning) {
  build();
  improve();
  explore();
}`}</pre>
          </div>
        </div>
        <Scene />
      </section>

      <section className="wrap stack" aria-label="Main technologies">
        <Reveal as="ul" className="sheet stagger">
          {stack.map((name, i) => (
            <li key={name} style={{ '--i': i }}><SkillIcon name={iconFor[name] ?? name} size={32} /><span>{name}</span></li>
          ))}
        </Reveal>
      </section>

      <section className="wrap section">
        <Reveal className="section__head">
          <h2>Selected projects</h2>
          <Link to="/projects" className="text-link">All {projects.length} projects <ArrowRight size={16} /></Link>
        </Reveal>
        <div className="sheets">
          {selected.map((p, i) => <ProjectSheet key={p.id} delay={i * 90} project={p} number={projects.indexOf(p) + 1} />)}
        </div>
      </section>

      <section className="wrap section">
        <Reveal className="sheet closing">
          <div>
            <h2>Have something worth building?</h2>
            <p>Tell me what you need and I’ll get back to you by email.</p>
            <Link to="/contact" className="btn btn--solid">Get in touch <ArrowRight size={17} /></Link>
          </div>
          <BuildGauge />
        </Reveal>
      </section>
    </>
  )
}
