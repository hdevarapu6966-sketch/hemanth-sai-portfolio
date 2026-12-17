import { motion } from 'motion/react'
import { useReveal } from '../hooks/useMotion'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button, Section } from '../components/ui'
import { email } from '../data/profile'
import { ContactLinks } from '../components/ContactLinks'
import { projectTypes } from '../data/contact'
import { prepareEnquiry } from '../utils/enquiry'
import './Contact.css'

function EnquiryForm() {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [draft, setDraft] = useState<ReturnType<typeof prepareEnquiry>['draft']>()
  const preview = useRef<HTMLDivElement>(null)

  function prepare(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const result = prepareEnquiry(new FormData(form), projectTypes, email)
    // Focus the rendered result before the next input can receive focus.
    flushSync(() => {
      setErrors(result.errors)
      setDraft(result.draft)
    })
    if (result.draft) preview.current?.focus()
    else form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }

  return <form className="glass-card enquiry" aria-labelledby="enquiry-title"
    noValidate onSubmit={prepare} onChange={event => {
      setDraft(undefined)
      const name = event.target.name
      if (errors[name]) setErrors({ ...errors, [name]: '' })
    }}>
    <h3 id="enquiry-title">Project enquiry</h3>
    <p>Prepare a draft here, then send it from your email app. This site doesn’t send messages.</p>
    <div>
      <label htmlFor="project-type">Project type</label>
      <select id="project-type" name="type" required defaultValue=""
        aria-invalid={!!errors.type} aria-describedby={errors.type ? 'type-error' : undefined}>
        <option value="" disabled>Select a project type</option>
        {projectTypes.map(type => <option key={type}>{type}</option>)}
      </select>
      {errors.type && <p id="type-error" role="alert">{errors.type}</p>}
    </div>
    <div>
      <label htmlFor="description">Project description</label>
      <textarea id="description" name="description" required rows={4} maxLength={1200}
        placeholder="What should the solution do, and who will use it?"
        aria-invalid={!!errors.description} aria-describedby={errors.description ? 'privacy description-error' : 'privacy'}/>
      <p id="privacy">Up to 1,200 characters. Leave out credentials and confidential information.</p>
      {errors.description && <p id="description-error" role="alert">{errors.description}</p>}
    </div>
    <div className="enquiry-pair">
      <label>Budget range <span>(optional)</span>
        <input name="budget" maxLength={80} placeholder="e.g. USD 2,000–5,000"/>
      </label>
      <label>Expected timeline <span>(optional)</span>
        <input name="timeline" maxLength={80} placeholder="e.g. 6 weeks"/>
      </label>
    </div>
    <Button type="submit" disabled={!ready}>Prepare email draft <ArrowRight size={17} aria-hidden="true"/></Button>
    {draft && <div ref={preview} tabIndex={-1} className="draft" role="region" aria-label="Email draft">
      <strong>{draft.subject}</strong>
      <p>Nothing has been sent. Copy the brief below into an email to {email}
        {draft.href.length <= 1800 ? ' or open your email app.' : '. This brief is too long for a reliable email link.'}</p>
      <textarea readOnly aria-label="Project brief to copy" value={draft.body} rows={6}
        onFocus={event => event.currentTarget.select()}/>
      {draft.href.length <= 1800 && <a className="button button--secondary" href={draft.href}>
        Open email app <ArrowUpRight size={17} aria-hidden="true"/>
      </a>}
    </div>}
  </form>
}

export default function Contact() {
  const reveal = useReveal()
  return <Section id="contact" aria-labelledby="contact-title">
    <div className="contact-layout">
      <motion.div className="contact-copy" {...reveal()}>
        <div className="role">Contact</div>
        <h2 id="contact-title">Have an AI idea? <span className="gradient-text">Let's build something intelligent together.</span></h2>
        <p>Whether you need an AI-powered application, intelligent automation, private AI infrastructure or a custom voice agent, let's discuss how we can build it.</p>
        <ContactLinks/>
      </motion.div>
      <EnquiryForm/>
    </div>
  </Section>
}

