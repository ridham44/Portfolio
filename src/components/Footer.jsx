import { personalInfo } from '../data/resumeData'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span>&copy; {new Date().getFullYear()} {personalInfo.name}</span>
        <span className="note">const better = tomorrow();</span>
        <span className="footer__links">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${personalInfo.email}`}>Email</a>
        </span>
      </div>
    </footer>
  )
}
