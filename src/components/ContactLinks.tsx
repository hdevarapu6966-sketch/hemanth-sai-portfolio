import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/profile'

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  const { email, phone, location, linkedin, github } = profile
  return (
    <address className="contact-links">
      <a href={'mailto:' + email}><Mail size={17} aria-hidden="true"/>{email}</a>
      {!compact && <a href={'tel:' + phone.replace(/\s/g, '')}>
        <Phone size={17} aria-hidden="true"/>{phone}
      </a>}
      {[['LinkedIn', linkedin], ['GitHub', github]].map(([name, url]) => url && (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer">
          {name}<ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      ))}
      <span><MapPin size={17} aria-hidden="true"/>{location}</span>
    </address>
  )
}

