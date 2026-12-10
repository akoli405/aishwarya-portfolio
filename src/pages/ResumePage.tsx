
import { Download, FileText } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'


const resumes = [
  {
    title: 'React Developer | Angular Developer',
    description:
      'Frontend-focused profile highlighting React development and modern web technologies.',
    file: 'Aishwarya_Koli_5-6yrs_ReactJs.pdf',
    technologies: ['React.js', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    label: '01',
  },
  {
    title: 'Drupal Developer',
    description:
      'CMS engineering profile highlighting extensive Drupal experience alongside React and Angular.',
    file: 'Aishwarya_Koli_8yrs_Drupal.pdf',
    technologies: ['Drupal 8/9/10', 'PHP', 'Twig', 'React.js', 'JavaScript', 'Angular'],
    label: '02',
  },
  {
    title: 'React + Drupal + Angular | Project Portfolio',
    description:
      'Comprehensive engineering profile showcasing frontend technologies, CMS expertise and detailed enterprise project experience.',
    file: 'AishwaryaKoli_8yrs_with Projects.pdf',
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
              href={`${import.meta.env.BASE_URL}resumes/${encodeURIComponent(resume.file)}`}
              download={resume.file}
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
