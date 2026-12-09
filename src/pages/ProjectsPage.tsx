import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
const projects = [
  { number: '01', name: 'Enterprise application', type: 'ENTERPRISE · FRONTEND', description: 'A complex business application with multiple modules, workflows and role-based user experiences.', stack: ['Angular', 'TypeScript', 'HTML', 'SCSS'] },
  { number: '02', name: 'React application', type: 'WEB APPLICATION · REACT', description: 'A modern frontend experience focused on reusable components, clear state management and responsive UI.', stack: ['React', 'JavaScript', 'CSS'] },
  { number: '03', name: 'Drupal platform', type: 'CMS · WEB DEVELOPMENT', description: 'Content-driven digital experiences combining Drupal capabilities with frontend implementation.', stack: ['Drupal', 'PHP', 'JavaScript', 'Twig'] },
]
export default function ProjectsPage() {
  return <div className="container content-page"><SectionHeading eyebrow="SELECTED WORK" title="Projects" description="A closer look at the products, platforms and experiences I’ve helped bring to life." />
    <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-body"><span className="eyebrow">{project.type}</span><h2>{project.name}</h2><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="project-arrow" /></article>)}</div>
    <p className="page-note">Project names and descriptions are starter placeholders. We’ll replace these with your actual project details and only include information that can be shared publicly.</p>
  </div>
}
