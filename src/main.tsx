import { createRoot, hydrateRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import './styles/global.css'
import './styles/animations.css'
import App from './App'

const root = document.getElementById('root')!
const app = <MotionConfig reducedMotion="user"><App /></MotionConfig>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
