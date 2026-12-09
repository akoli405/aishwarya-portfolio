import { Download, FileText } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
const resumes = [
  { title: 'React Developer', subtitle: 'React-focused frontend profile', file: 'react-developer.pdf', label: '01' },
  { title: 'Angular + React Developer', subtitle: 'Frontend engineering across both frameworks', file: 'react-angular-developer.pdf', label: '02' },
  { title: 'React + Drupal Developer', subtitle: 'Frontend and Drupal-focused profile', file: 'react-drupal-developer.pdf', label: '03' },
]
export default function ResumePage() {
  return <div className="container content-page"><SectionHeading eyebrow="CAREER SNAPSHOT" title="Resume centre" description="Choose the version that best matches the role you’re exploring." />
    <div className="resume-list">{resumes.map((resume) => <article className="resume-card" key={resume.file}><span className="resume-index">{resume.label}</span><FileText size={23} className="resume-icon" /><div className="resume-info"><h2>{resume.title}</h2><p>{resume.subtitle}</p></div><a className="button button-ghost download-button" href={`${import.meta.env.BASE_URL}resumes/${resume.file}`} download><Download size={16} /> Download PDF</a></article>)}</div>
    <p className="page-note">Add your final PDF files to <code>public/resumes/</code> using the filenames shown above. The download links are ready.</p>
  </div>
}
