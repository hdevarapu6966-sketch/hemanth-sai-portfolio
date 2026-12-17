import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { ease, useCompactNav, useReduced } from '../hooks/useMotion'
import { profile, navigation } from '../data/profile'
import { Container } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const toggle = useRef<HTMLButtonElement>(null)
  const reduced = useReduced()
  const compact = useCompactNav()
  const hidden = compact && !open
  useEffect(() => {
    const sections = navigation.map(name => document.getElementById(name.toLowerCase())!)
    let frame = 0
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function update() {
      frame = 0
      const index = sections.reduce((last, el, i) => el.getBoundingClientRect().top <= 110 ? i : last, 0)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'Contact' : navigation[index])
    }
    const desktop = matchMedia('(min-width: 60rem)')
    const close = () => setOpen(false)
    update()
    desktop.addEventListener('change', close)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      desktop.removeEventListener('change', close)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return <header onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <Container className="bar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="gradient-text">{profile.displayName}</span>
      </a>
      <button className="toggle" aria-label="Navigation menu" aria-expanded={open}
        aria-controls="links" ref={toggle} onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
      <motion.nav id="links" aria-label="Main" inert={hidden} initial={false}
        animate={{ opacity: hidden ? 0 : 1, y: hidden && !reduced ? -6 : 0 }}
        transition={{ duration: compact && !reduced ? .18 : 0, ease }}>
        {navigation.map(name => <a key={name} href={'#'+name.toLowerCase()}
          aria-current={active === name ? 'location' : undefined} onClick={() => setOpen(false)}>
          {name}
          {active === name && <motion.span layoutId="indicator" transition={{duration: reduced || compact ? 0 : .24, ease}}/>}
        </a>)}
      </motion.nav>
      <a className="button talk" href="#contact" onClick={() => setOpen(false)}>Let's Talk <ArrowUpRight size={17}/></a>
    </Container>
  </header>
}
