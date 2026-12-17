import { ArrowUp } from 'lucide-react'
import { ContactLinks } from './ContactLinks'
import { profile, navigation } from '../data/profile'
import { Container } from './ui'

export default function Footer() {
  return <footer>
    <Container className="footer-row">
      <div className="footer-identity">
        <strong>{profile.fullName}</strong>
        <p>{profile.professionalTitle}</p>
      </div>
      <ContactLinks/>
      <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.displayName}</p>
      <nav aria-label="Footer">
        {navigation.map(name => <a key={name} href={'#' + name.toLowerCase()}>{name}</a>)}
      </nav>
      <a href="#home" aria-label="Back to top"><ArrowUp size={19}/></a>
    </Container>
  </footer>
}

