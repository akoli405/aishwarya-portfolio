import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Aishwarya Koli</span>
        <span className="footer-note">Designed with intention. Built with code.</span>
        <div className="social-links">
          <a href="https://github.com/akoli405" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/aishwarya-koli/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="mailto:akoli405@gmail.com" aria-label="Email"><Mail size={17} /></a>
          <a href="#top" aria-label="Back to top"><ArrowUpRight size={17} /></a>
        </div>
      </div>
    </footer>
  )
}
