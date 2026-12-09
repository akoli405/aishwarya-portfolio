
import SectionHeading from '../components/SectionHeading'

const skillGroups = [
  {
    title: 'Frontend Engineering',
    items: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS / SCSS']
  },
  {
    title: 'CMS & Web Platforms',
    items: ['Drupal 8', 'Drupal 9', 'Drupal 10', 'PHP', 'Twig']
  },
  {
    title: 'API & Enterprise Platforms',
    items: ['IBM API Connect', 'IBM DataPower']
  }
]

const experience = [
  {
    role: 'Consultant',
    company: 'Capgemini Technology Services India Limited',
    period: '12/2021 - Present',
    details:
      'Enterprise project experience across financial management, security compliance, HR applications and network management, including Drupal and Angular & React.js Experience.'
  },
  {
    role: 'Senior Software Engineer',
    company: 'Nelito Systems Ltd.',
    period: '09/2020 - 10/2021',
    details:
      'Worked on banking API developer portal initiatives involving IBM API Connect and DataPower.'
  },
  {
    role: 'Senior Software Engineer',
    company: '4Bell Technology',
    period: '06/2020 - 08/2020',
    details:
      'Worked on client-side projects'
  },
  {
    role: 'Web Developer',
    company: 'Ornate Software Solutions Ltd.',
    period: '02/2017 - 03/2019',
    details:
      'Created Government Informational projects under (Make in India) for multiple states ensuring compliance and meeting GIGW standards'
  }
]

export default function ExperiencePage() {
  return (
    <div className="container content-page">
      <SectionHeading
        eyebrow="CAPABILITIES & CAREER"
        title="Skills & Experience"
        description="The technologies I work with and the professional experience behind them."
      />

      <section className="experience-section">
        <div className="subsection-heading">
          <span className="eyebrow">TECHNICAL TOOLKIT</span>
          <h2>Technologies & Platforms</h2>
        </div>

        <div className="skill-grid">
          {skillGroups.map(group => (
            <article className="skill-card my-4" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.items.map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
            
          ))}
          <hr/>
        </div>
      </section>

      <section className="experience-section mt-6">
        <div className="subsection-heading">
          <span className="eyebrow">CAREER JOURNEY</span>
          <h2>Professional Experience</h2>
        </div>

        <div className="timeline">
          {experience.map(item => (
            <article className="timeline-item" key={item.company}>
              <span className="timeline-dot" />
              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.details}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
