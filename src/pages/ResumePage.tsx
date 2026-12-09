
import { Download, FileText } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const resumes = [
  {
    title: 'React Developer | Angular Developer',
    description:
      'Frontend-focused profile highlighting React development and modern web technologies.',
    file: 'react-developer.pdf',
    technologies: ['React.js', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    label: '01',
  },
  {
    title: 'Drupal Developer',
    description:
      'Frontend and CMS engineering profile highlighting extensive Drupal experience alongside React and Angular.',
    file: 'react-drupal-developer.pdf',
    technologies: ['React.js', 'Drupal 8/9/10', 'PHP', 'Twig', 'JavaScript', 'Angular',],
    label: '02',
  },
  {
    title: 'React + Drupal + Angular | Project Portfolio',
    description:
      'Frontend engineering profile covering Angular, React and enterprise application development.',
    file: 'react-angular-developer.pdf',
    technologies: [
      'React.js',
      'Drupal 8/9/10',
      'Angular',
      'PHP',
      'Twig',
      'JavaScript',
      'TypeScript',
      'Enterprise Projects',
    ],
    label: '03',
  },
]

export default function ResumePage() {
  return (
    <div className="container content-page">
      <SectionHeading
        eyebrow="CAREER SNAPSHOT"
        title="Explore My Professional Profile"
        description="Choose the resume that best matches the role you're hiring for. Each version highlights a different combination of my experience."
      />

      <div className="resume-list">
        {resumes.map((resume) => (
          <article className="resume-card" key={resume.file}>
            <span className="resume-index">{resume.label}</span>

            <FileText size={23} className="resume-icon" />

            <div className="resume-info">
              <h2>{resume.title}</h2>
              <p>{resume.description}</p>

              <div className="project-tech">
                {resume.technologies.map((technology) => (
                  <span className="tech-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <a
              className="button button-ghost download-button"
              href={`${import.meta.env.BASE_URL}resumes/${resume.file}`}
              download
            >
              <Download size={16} />
              Download PDF
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
