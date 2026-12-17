import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import { entrance, stagger, useEntrances } from '../hooks/useMotion'
import { email, profile, technologies } from '../data/profile'
import { Container } from '../components/ui'
import NeuralKnot from '../components/NeuralKnot'

export default function Hero() {
  const enabled = useEntrances()
  const rise = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: enabled ? entrance : { duration: 0 } }
  }
  return <section id="home" aria-labelledby="headline">
    <Container className="hero">
      <motion.div className="copy" initial={enabled ? 'hidden' : false} animate="show"
        variants={{show:{transition:{staggerChildren: enabled ? stagger : 0}}}}>
        <motion.div className="role" variants={rise}>{profile.professionalTitle}</motion.div>
        <motion.h1 id="headline" variants={rise}>Engineering<br/> Intelligent Solutions.<br/>
          <span className="gradient-text">Building the Future<br/> with AI.</span>
        </motion.h1>
        <motion.p variants={rise}>I design and develop AI-powered applications, intelligent automation systems, private LLM infrastructure and scalable full-stack solutions that solve real business problems.</motion.p>
        <motion.div className="actions" variants={rise}>
          <a className="button button--primary" href="#projects">Explore My Work <ArrowRight size={18}/></a>
          <a className="button button--secondary" href={'mailto:'+email}>Let's Collaborate <ArrowUpRight size={18}/></a>
        </motion.div>
        <motion.ul variants={rise} aria-label="Technologies">
          {technologies.map(name => <li key={name}>{name}</li>)}
        </motion.ul>
      </motion.div>
      <NeuralKnot/>
      <a className="scroll" href="#about">Scroll to explore <ChevronDown size={17}/></a>
    </Container>
  </section>
}
