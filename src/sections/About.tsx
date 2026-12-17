import { useState } from 'react'
import { ContactLinks } from '../components/ContactLinks'
import { profile } from '../data/profile'
import { Braces, ChevronDown, Download, MessagesSquare, Network, Workflow } from 'lucide-react'
import { motion } from 'motion/react'
import { useReveal } from '../hooks/useMotion'
import { Section } from '../components/ui'
import { about } from '../data/about'
import './About.css'

const icons = { workflow: Workflow, code: Braces, ai: Network, team: MessagesSquare }

export default function About() {
  const reveal = useReveal()
  const [photoFailed, setPhotoFailed] = useState(false)
  return (
    <Section id="about" aria-labelledby="about-heading">
      <div className="about-layout">
        <motion.div className="portrait" {...reveal()}>
          {profile.profileImage && !photoFailed ? (
            <img src={profile.profileImage} alt={`Portrait of ${profile.fullName}`} loading="lazy"
              decoding="async" onError={() => setPhotoFailed(true)}/>
          ) : (
            <div className="portrait-placeholder" aria-hidden="true">
              <span className="gradient-text">{profile.displayName.split(' ').map(part => part[0]).join('')}</span>
            </div>
          )}
        </motion.div>
        <motion.div className="about-story" {...reveal()}>
          <div className="role">{about.label}</div>
          <h2 id="about-heading" className="gradient-text">{profile.fullName}</h2>
          <strong className="about-lead">{profile.professionalTitle}</strong>
          <p>{profile.biography}</p>
          {about.journey.map(text => <p key={text}>{text}</p>)}
          <ContactLinks compact/>
          {profile.resumePath && (
            <a className="button button--secondary" href={profile.resumePath} download>
              <Download size={18} aria-hidden="true"/>Download résumé
            </a>
          )}
        </motion.div>
        <div className="about-highlights">
          <h3>{about.highlightsTitle}</h3>
          {about.highlights.map((item, index) => {
            const Icon = icons[item.icon]
            return (
              <motion.details key={item.title} {...reveal(index)}>
                <summary>
                  <Icon className="about-icon" aria-hidden="true"/>
                  <span><strong>{item.title}</strong>{item.summary}</span>
                  <ChevronDown className="about-chevron" size={18} aria-hidden="true"/>
                </summary>
                <p>{item.detail}</p>
              </motion.details>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
