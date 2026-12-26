import projects from '../../data/projects'
import ProjectTitle from '../../components/ProjectTitle'
import { pageMetadata } from '../../lib/site'

const description = 'Things I build in the open.'

export const metadata = {
  ...pageMetadata({
  title: 'Projects by Edmo Lima',
  description,
  path: '/projects',
  og: 'projects',
}),
  // An empty page has nothing to offer in search results.
  robots: { index: projects.length > 0 },
}

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <p className="lead">{description}</p>
      {projects.length > 0 ? (
        <ul className="list">
          {projects.map(project => (
            <li className="row" key={project.title}>
              <div>
                <ProjectTitle {...project} />
                <p>{project.description}</p>
              </div>
              <span className="small">{project.year}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nothing here yet. New projects are on the way.</p>
      )}
    </>
  )
}
