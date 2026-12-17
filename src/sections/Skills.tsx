import { useState } from 'react'
import { AudioLines, BrainCircuit, Database, PanelsTopLeft, Terminal, Workflow } from 'lucide-react'
import { motion } from 'motion/react'
import { useReveal } from '../hooks/useMotion'
import { Section } from '../components/ui'
import { skills } from '../data/skills'
import './Skills.css'

const icons = {
  ai: BrainCircuit, backend: Database, frontend: PanelsTopLeft,
  voice: AudioLines, automation: Workflow, tools: Terminal
}

function SkillCard({ group, index }: { index: number; group: typeof skills[number] }) {
  const [selected, setSelected] = useState(0)
  const reveal = useReveal()
  const Icon = icons[group.icon]
  const titleId = 'skill-' + group.icon
  const [name, description] = group.items[selected]

  return (
    <motion.article className="glass-card skill-card" aria-labelledby={titleId}
      {...reveal(index)}>
      <h3 id={titleId}><Icon aria-hidden="true"/>{group.title}</h3>
      <div className="skill-options" role="group" aria-labelledby={titleId}>
        {group.items.map(([label], index) => (
          <button type="button" key={label} aria-pressed={selected === index}
            onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true"><strong>{name}</strong>{description}</p>
    </motion.article>
  )
}

export default function Skills() {
  const reveal = useReveal()
  return (
    <Section id="skills" aria-labelledby="skills-title">
      <div className="role">Technical skills</div>
      <motion.h2 {...reveal()} id="skills-title">Technology <span className="gradient-text">stack</span></motion.h2>
      <p>Select a skill to see how it fits into an application.</p>
      <div className="skill-grid">
        {skills.map((group, index) => <SkillCard index={index} key={group.icon} group={group}/>)}
      </div>
    </Section>
  )
}

