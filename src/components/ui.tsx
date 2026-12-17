import type { ComponentPropsWithoutRef as Props } from 'react'

export function Container({ className = '', ...props }: Props<'div'>) {
  return <div className={`container ${className}`} {...props} />
}

export function Section({ className = '', children, ...props }: Props<'section'>) {
  return <section className={`section ${className}`} {...props}>
    <Container>{children}</Container>
  </section>
}

export function GlassCard({ className = '', ...props }: Props<'div'>) {
  return <div className={`glass-card ${className}`} {...props} />
}

type ButtonProps = Props<'button'> & { variant?: 'primary' | 'secondary' }

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button type="button" className={`button button--${variant} ${className}`} {...props} />
}
