import { lazy, Suspense, useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { motion, useInView } from 'motion/react'
import { useReveal } from '../hooks/useMotion'
import { Section } from '../components/ui'
import { projects, type Project } from '../data/projects'
import { email } from '../data/profile'
import './Projects.css'

const ProjectArt = lazy(() => import('../components/ProjectArt'))
const categories = ['All projects', 'Featured', ...new Set(projects.map(project => project.category))]

function CaseStudy({ project }: { project: Project }) {
  const reveal = useReveal()
  const media = useRef<HTMLDivElement>(null)
  const nearViewport = useInView(media, { once: true, margin: '480px 0px' })
  const [imageFailed, setImageFailed] = useState(false)
  const subject = encodeURIComponent('Discuss a project similar to ' + project.name)
  const [expanded, setExpanded] = useState(!!project.featured)
  return (
    <motion.article className="case" data-featured={project.featured || undefined} aria-labelledby={project.art + '-title'}
      {...reveal()}>
      <figure className="case-visual">
        <div ref={media} className="case-media" style={{ backgroundImage:
          `radial-gradient(ellipse at center, ${project.color}24, transparent 72%)` }}>
          {project.image ? (
            imageFailed ? <span className="media-error">Screenshot unavailable</span> :
              <img src={project.image.src} alt={project.image.alt} loading="lazy"
                decoding="async" onError={() => setImageFailed(true)}/>
          ) : <>
            {nearViewport && <Suspense fallback={null}><ProjectArt project={project}/></Suspense>}
            <small>Temporary illustration</small>
          </>}
        </div>
        <figcaption>
          <span>Implementation flow</span>
          <ol>{project.flow.map(step => <li key={step}>{step}</li>)}</ol>
        </figcaption>
      </figure>
      <div className="case-copy">
        <div className="case-meta">
          {project.featured && <b>{project.featured}</b>}
          {project.industry}
          <span data-status={project.status}>{project.status}</span>
        </div>
        <h3 id={project.art + '-title'}>{project.name}</h3>
        <dl>
          <dt>Business problem</dt><dd>{project.problem}</dd>
          <dt>Solution</dt><dd>{project.solution}</dd>
          <dt>My role</dt><dd>{project.role}</dd>
          <dt>What I built</dt><dd>{project.contribution}</dd>
          <dt>Technology stack</dt>
          <dd><ul role="list">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul></dd>
        </dl>
        {project.statusNote && <p className="deployment-note">{project.statusNote}</p>}
        <details open={expanded} onToggle={e => setExpanded(e.currentTarget.open)}>
          <summary>Technical architecture <Plus size={18} aria-hidden="true"/></summary>
          <p>{project.architecture}</p>
        </details>
        <a href={`mailto:${email}?subject=${subject}`} aria-label={`Discuss a similar project — ${project.name}`}>
          Discuss a similar project <ArrowUpRight size={18} aria-hidden="true"/>
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const reveal = useReveal()
  const [filter, setFilter] = useState(categories[0])
  const visible = projects.filter(p => filter === 'All projects' ||
    (filter === 'Featured' ? p.featured : p.category === filter))
  return <Section id="projects" aria-labelledby="projects-title">
    <div className="role">Selected work</div>
    <motion.h2 {...reveal()} id="projects-title">Featured <span className="gradient-text">projects</span></motion.h2>
    <div className="case-filters" role="group" aria-label="Filter projects">
      {categories.map(category => <button key={category} type="button"
        aria-pressed={category === filter} onClick={() => setFilter(category)}>
        {category}
      </button>)}
    </div>
    <p className="case-note" role="status">{visible.length} projects · {filter}</p>
    <div>{visible.map(project => <CaseStudy key={project.name} project={project}/>)}</div>
  </Section>
}

