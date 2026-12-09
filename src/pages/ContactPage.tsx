
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aishwarya-koli/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/akoli405',
    icon: Github,
  },
  {
    label: 'Email',
    href: 'mailto:akoli405@gmail.com',
    icon: Mail,
  },
]

export default function ContactPage() {
  const email = 'akoli405@gmail.com'

  return (
    <div className="container content-page">
      <SectionHeading
        eyebrow="HAVE A GOOD OPPORTUNITY?"
        title="Let's connect."
        description="Open to exciting opportunities in React and Drupal tech stack. Let's connect and build something meaningful."
      />

      <div className="contact-panel">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>Let's discuss your next opportunity.</h2>
        <p>
          Whether you're hiring, exploring a collaboration, or simply
          want to connect, I'd be happy to hear from you.
        </p>

        <a
          className="button button-primary"
          href={`mailto:${email}`}
        >
          Send an email <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="contact-links">
        {contactLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={label === 'Email' ? undefined : '_blank'}
            rel={label === 'Email' ? undefined : 'noreferrer'}
          >
            <Icon size={18} />
            {label}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>

      <p className="page-note">
        Open to opportunities, professional networking and meaningful
        collaborations.
      </p>
    </div>
  )
}
