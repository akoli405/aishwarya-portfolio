
import { Code2, Layers3, BriefcaseBusiness, GraduationCap,Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Engineering',
    description:
      'Building web experiences using React, Angular, JavaScript and modern frontend technologies.',
  },
  {
    icon: Layers3,
    title: 'CMS & Enterprise Applications',
    description:
      'Professional experience with Drupal 8, 9 and 10, PHP, Twig and enterprise web platforms.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Enterprise Delivery',
    description:
      'Contributing to business applications across financial management, HR, security compliance and API platforms.',
  },

{
  icon: Sparkles,
  title: 'AI & Emerging Technologies',
  description:
    'Exploring AI-assisted development, generative AI tools and emerging technologies to improve development workflows, productivity and problem-solving.',
},

]


export default function AboutPage() {
  return (
    <div className="container content-page">
      <SectionHeading
        eyebrow="THE PERSON BEHIND THE CODE"
        title="About me"
        description="A little context on my journey, the way I work, and what I care about building."
      />

      <div className="content-panel">
        <span className="eyebrow">MY STORY</span>

        <h2>
          Software engineer passionate about building meaningful web
          experiences.
        </h2>

        <p className="lead">
          I'm a software engineer with 8+ years of professional experience
          in web application development, working across frontend
          technologies, CMS platforms and enterprise applications.
          My experience spans React.js, Angular and Drupal, with a
          growing focus on modern frontend engineering.
        </p>

        <p>
          Throughout my career, I've had the opportunity to contribute
          to enterprise projects involving financial management,
          security compliance, HR applications, network management
          and banking API platforms. These experiences have helped
          me understand how technology supports real business needs
          and how to build applications that are practical,
          maintainable and user-focused.
        </p>

        <p>
          I'm particularly interested in strengthening my frontend
          engineering expertise, solving complex problems and
          continuously learning through the work I do.
        </p>
      </div>

      <section className="experience-section">
        <div className="subsection-heading">
          <span className="eyebrow">WHAT I BRING</span>
          <h2>My areas of expertise</h2>
        </div>

        <div className="skill-grid">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article className={`skill-card ${title === 'AI & Emerging Technologies' ? 'ai-highlight-card' : ''}`} key={title}>
              <Icon size={23} className="resume-icon" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section">
        <div className="subsection-heading">
          <span className="eyebrow">EDUCATION</span>
          <h2>Academic background</h2>
        </div>

        <article className="skill-card">
          <GraduationCap size={24} className="resume-icon" />
          <h3>Bachelor of Science – Information Technology</h3>
          <p>University of Mumbai · 2015</p>
        </article>
      </section>
    </div>
  )
}
