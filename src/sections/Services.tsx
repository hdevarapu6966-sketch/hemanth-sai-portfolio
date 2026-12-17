import { ArrowUpRight, AudioLines, Check, FileScan, PanelsTopLeft, Search, Server, Workflow } from 'lucide-react'
import { motion } from 'motion/react'
import { useReveal } from '../hooks/useMotion'
import { Section } from '../components/ui'
import { email } from '../data/profile'
import { services } from '../data/services'
import './Services.css'

const icons = {
  workflow: Workflow, search: Search, voice: AudioLines,
  private: Server, document: FileScan, app: PanelsTopLeft
}

function ServiceCard({ service, index }: { index: number; service: typeof services[number] }) {
  const reveal = useReveal()
  const Icon = icons[service.icon]
  const subject = encodeURIComponent('Project enquiry — ' + service.title)
  return (
    <motion.article className="glass-card service-card"
      {...reveal(index)}>
      <Icon className="service-icon" aria-hidden="true" />
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul role="list">
        {service.deliverables.map(item => (
          <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
        ))}
      </ul>
      <a href={`mailto:${email}?subject=${subject}`}
        aria-label={`Discuss Project — ${service.title} by email`}>
        Discuss Project <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </motion.article>
  )
}

export default function Services() {
  const reveal = useReveal()
  return (
    <Section id="expertise" aria-labelledby="services-title">
      <div className="role">Technical expertise</div>
      <motion.h2 {...reveal()} id="services-title">AI services for <span className="gradient-text">your business</span></motion.h2>
      <div className="service-grid">
        {services.map((service, index) => <ServiceCard index={index} service={service} key={service.icon} />)}
      </div>
    </Section>
  )
}

