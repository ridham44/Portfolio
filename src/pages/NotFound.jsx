import { Link } from 'react-router-dom'
import Scene from '../components/Scene'

export default function NotFound() {
  return (
    <div className="wrap page notfound">
      <h1>Page not found</h1>
      <p className="lead">This address isn’t on the drawing. It may have moved, or the link may have a typo.</p>
      <div className="actions">
        <Link to="/" className="btn btn--solid">Go to home</Link>
        <Link to="/projects" className="btn">See projects</Link>
      </div>
      <Scene />
    </div>
  )
}
