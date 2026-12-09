import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
export default function ContactPage() {
  return <div className="container content-page"><SectionHeading eyebrow="HAVE A GOOD OPPORTUNITY?" title="Let's connect." description="I’m always happy to connect with people building thoughtful products and meaningful teams." />
    <div className="contact-panel"><span className="eyebrow">GET IN TOUCH</span><h2>Have a role, project or idea in mind?</h2><p>Drop me a message. I’d love to hear what you’re working on.</p><a className="button button-primary" href="mailto:">Send an email <ArrowUpRight size={17} /></a></div>
    <div className="contact-links"><a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} /></a><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={15} /></a><a href="mailto:"><Mail size={18} /> Email <ArrowUpRight size={15} /></a></div>
    <p className="page-note">We’ll replace the placeholder social URLs and email address with your actual professional links.</p>
  </div>
}
