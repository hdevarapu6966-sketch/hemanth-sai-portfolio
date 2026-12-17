import { useId } from 'react'
import type { Project } from '../data/projects'

function contours(shape: Project['art'], i: number) {
  const t = i / 48
  switch (shape) {
    case 'core':
      return <rect x="-100" y="-100" width="200" height="200" rx="32"
        transform={`rotate(${45 + i * 2.8}) scale(${1 - .68*t})`} />
    case 'wave':
      return <path d={`M-280 0 C-120 -12 -115 ${270*t-120} -40 0 S55 ${330*t-190} 120 0 Q180 ${65-110*t} 280 0`} />
    case 'funnel':
      return <ellipse cy={180*t-90} rx={45+105*(1-t)**2} ry={16+24*(1-t)**2} />
    case 'paper':
      return <path transform={`translate(0 ${i*2.2-53})`} d="M-126 0 0 -70 126 0 0 70Z" />
    case 'globe':
      return <ellipse transform="rotate(28)" rx={Math.abs(122-5*i)} ry="122" />
    case 'home':
      return <path d="M-116 -18 0 -118 116 -18V92H32V6H-32V92H-116Z"
        transform={`translate(${(t-.5)*75} ${(t-.5)*38}) scale(${1-.52*t})`} />
  }
}

export default function ProjectArt({ project }: {project: Project}) {
  const id = useId()
  return (
    <svg viewBox="-260 -170 520 340" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={id} x2="95%" y2="55%">
          <stop stopColor="#3569ff"/>
          <stop offset=".55" stopColor={project.color}/>
          <stop offset="1" stopColor="#d4faff"/>
        </linearGradient>
      </defs>
      <g stroke={project.color} opacity=".32">
        <circle r="150" strokeDasharray="2 9"/>
        <path d="M-230 0H230 M0 -160V160" strokeDasharray="3 6"/>
        {[-1,1].map(x => <path key={x} transform={`scale(${x} 1)`} d="M188 -96h12m-6 -6v12M188 96h12m-6 -6v12"/>)}
      </g>
      <g stroke={`url(#${id})`} strokeWidth="1.25">
        {Array.from({length:49}, (_,i) =>
          <g key={i} opacity={.45+.5*Math.cos(i/10)**2}>{contours(project.art,i)}</g>
        )}
        {project.art === 'globe' && <ellipse rx="171" ry="38" transform="rotate(-24)"/>}
      </g>
    </svg>
  )
}

