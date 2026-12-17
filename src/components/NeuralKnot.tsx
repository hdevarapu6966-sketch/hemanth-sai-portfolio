import { motion } from 'motion/react'
import { useEntrances } from '../hooks/useMotion'
import small from '../assets/knot-640.webp'
import large from '../assets/knot-1200.webp'

export default function NeuralKnot() {
  const enabled = useEntrances()
  return (
    <motion.picture className="knot" aria-hidden="true"
      animate={{ y: enabled ? [0, -6, 0] : 0 }}
      transition={{ duration: enabled ? 4.8 : 0, ease: 'easeInOut' }}>
      <source media="(max-width: 50rem)" srcSet={small} />
      <img src={large} width="1200" height="1200" alt="" decoding="async" />
    </motion.picture>
  )
}
