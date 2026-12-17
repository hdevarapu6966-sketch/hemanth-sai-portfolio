import { CodeXml, Layers, Users } from 'lucide-react'
import { motion } from 'motion/react'
import { useReveal } from '../hooks/useMotion'
import { Section } from '../components/ui'
import { experience } from '../data/experience'
import './Experience.css'

const icons = { development: CodeXml, leadership: Users, architecture: Layers }
const month = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })

function Month({ value }: { value: string }) {
  return <time dateTime={value}>{month.format(new Date(value + '-01T00:00:00Z'))}</time>
}

export default function Experience() {
  const reveal = useReveal()
  return (
    <Section id="experience" aria-labelledby="experience-title">
      <div className="role">Engineering &amp; leadership</div>
      <motion.h2 {...reveal()} id="experience-title">Professional <span className="gradient-text">experience</span></motion.h2>
      <ol className="career" role="list">
        {experience.map(entry => {
          const Icon = icons[entry.icon]
          return (
            <li key={entry.title}>
              <span className="career-marker" aria-hidden="true"><Icon size={20}/></span>
              <div className="career-period">
                {entry.kind === 'responsibilities' ? 'Across projects' : entry.dates
                  ? <><Month value={entry.dates.start}/> – <Month value={entry.dates.end}/></>
                  : 'After the internship'}
              </div>
              <motion.div className="career-copy"
                {...reveal()}>
                <h3>{entry.title}</h3>
                <ul className="responsibilities">
                  {entry.responsibilities.map(task => <li key={task}>{task}</li>)}
                </ul>
                {entry.technologies && (
                  <ul className="career-tags" aria-label="Technologies" role="list">
                    {entry.technologies.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                )}
              </motion.div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

