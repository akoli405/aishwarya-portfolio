import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

type Project = {
  title: string
  client: string
  period: string
  description: string
  technologies: string[]
  category: string
}

const projects: Project[] = [
  {
    title: 'Financial Management Application',
    client: 'Capgemini France',
    period: 'June 2025 – September 2025',
    description:
      'Enterprise financial management application combining Drupal 10 and React.js to support business workflows and application functionality.',
    technologies: ['Drupal 10', 'React.js', 'JavaScript'],
    category: 'Frontend + CMS',
  },
  {
    title: 'Security Compliance & Scan Reporting',
    client: 'Capgemini',
    period: 'April 2025',
    description:
      'Security compliance and scan reporting application built on Drupal 10 for enterprise reporting and compliance-related workflows.',
    technologies: ['Drupal 10', 'PHP', 'Twig'],
    category: 'Enterprise Web Application',
  },
  {
    title: 'HR Applications',
    client: 'Capgemini France / Spain',
    period: '2022 – 2023',
    description:
      'Worked on enterprise HR applications across Drupal 8 and Drupal 9, supporting business-facing application requirements.',
    technologies: ['Drupal 8', 'Drupal 9', 'PHP', 'Twig'],
    category: 'Enterprise CMS',
  },
  {
    title: 'Computer & VLAN Network Management',
    client: 'Capgemini',
    period: 'January 2023 – May 2023',
    description:
      'Enterprise application for computer and VLAN network management, developed using Drupal 9.',
    technologies: ['Drupal 9', 'PHP', 'Twig'],
    category: 'Enterprise Web Application',
  },
  {
    title: 'Banking API Developer Portals',
    client: 'Nelito Systems',
    period: '2020 – 2021',
    description:
      'Worked on banking API developer portal initiatives involving enterprise API management and integration platforms.',
    technologies: ['IBM API Connect', 'IBM DataPower'],
    category: 'Banking & API Management',
  },
]

export default function ProjectsPage() {
  return (
    <>
    <div className="container content-page">
      <SectionHeading eyebrow="SELECTED WORK" title="Projects" description="A closer look at the products, platforms and experiences I’ve helped bring to life." />
    <div className="project-list">
      {projects.map((project, index) => (
        <article className="project-card" key={project.title}>
          <div className="project-number">{String(index + 1).padStart(2, '0')} </div>
          <div className="project-body">
            <span className="eyebrow">{project.category}</span>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="tag-list">
              {project.technologies.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
          <ArrowUpRight className="project-arrow" /></article>))}</div>
  </div>
  </>
  )  
}
