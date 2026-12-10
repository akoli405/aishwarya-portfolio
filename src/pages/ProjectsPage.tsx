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

type DetailedProject = {
  title: string
  technology: string
  description: string
  responsibilities: string[]
  features: string[]
}

const detailedProjects: DetailedProject[] = [
  {
    title: 'GRC Application',
    technology: 'React.js',
    description:
      'An enterprise-level Governance, Risk, and Compliance (GRC) application developed for organizational leadership and senior management, including CEOs and Directors. The application supports enterprise governance processes through dedicated business modules, including Audit and Risk Management, enabling management teams to monitor, review, and manage organizational compliance and risk-related activities.',
    responsibilities: [
      'Contributed to frontend development using React.js and modern JavaScript technologies.',
      'Developed reusable, modular, and responsive UI components for complex enterprise workflows.',
      'Worked on key business modules, including Audit and Risk Management.',
      'Integrated RESTful APIs to retrieve, submit, and manage application data across modules.',
      'Used React Hooks such as useState, useEffect, useMemo, useCallback, and useRef for state management and performance optimization.',
      'Implemented application state management using Context API and Redux/Reducer-based patterns.',
      'Integrated React Router for application navigation and routing.',
      'Applied component-based development practices to improve code reusability, maintainability, and consistency.',
      'Collaborated with backend developers and business stakeholders to translate enterprise requirements into functional application features.',
    ],
    features: [
      'React.js',
      'JavaScript',
      'Component-Based Architecture',
      'Reusable UI Components',
      'React Hooks',
      'Redux / Reducer',
      'Context API',
      'REST API Integration',
      'Dynamic Forms',
      'Enterprise Workflows',
      'Role-Based Functionality',
      'Responsive UI',
      'Performance Optimization',
    ],
  },
  {
    title: 'Medical Visit Pilot',
    technology: 'Angular | .NET',
    description:
      'A medical visit pilot application developed for Capgemini France to manage and streamline medical visit-related processes. The application provides role-based access and dashboards to support different user groups, enabling efficient management of medical visit information, data filtering, and reporting.',
    responsibilities: [
      'Contributed to Angular frontend development, implementing responsive application interfaces and business-specific functionalities.',
      'Integrated RESTful APIs with backend .NET services to retrieve and manage medical visit information.',
      'Used Swagger API documentation to understand endpoint specifications and validate request and response structures.',
      'Implemented dynamic search and debouncing to optimize search interactions and reduce unnecessary API requests.',
      'Developed advanced filtering capabilities to narrow down application records using multiple criteria.',
      'Worked on dashboard management and implemented data visualization using charts.',
      'Implemented role-based application functionality to support different user permissions and access requirements.',
      'Used reusable Angular components and services to improve consistency and maintainability.',
      'Collaborated with backend developers and business stakeholders to resolve integration issues and deliver enhancements.',
    ],
    features: [
      'Angular Components',
      'Angular Services',
      'TypeScript',
      'REST API Integration',
      'Swagger',
      'Search Debouncing',
      'Advanced Filtering',
      'Dynamic Dashboards',
      'Data Visualization',
      'Role-Based Access',
      'Tailwind CSS',
      'Responsive UI',
    ],
  },
  {
    title: 'DSR Application',
    technology: 'React.js',
    description:
      'An enterprise application developed to manage project-related audits, approval workflows, and reporting activities. The application streamlines audit-related processes through interfaces for managing audit records, tracking approvals, and accessing project reports.',
    responsibilities: [
      'Contributed to React.js frontend development for project audit and reporting workflows.',
      'Developed reusable components and data-driven interfaces to support audit management functionalities.',
      'Integrated REST APIs with .NET backend services for managing audit information and application records.',
      'Worked on approval-related screens and workflow interfaces to support project audit processes.',
      'Implemented dynamic data presentation and application interactions based on business requirements.',
      'Collaborated with backend developers and stakeholders to integrate frontend functionality with application services.',
      'Participated in debugging, issue resolution, and application enhancements.',
    ],
    features: [
      'React.js',
      'Reusable Components',
      'REST API Integration',
      '.NET Integration',
      'Audit Management',
      'Approval Workflows',
      'Dynamic Data Handling',
      'Reporting Interfaces',
    ],
  },
  {
    title: 'Compliance Portal',
    technology: 'Drupal 10 | React.js | Generative AI',
    description:
      'An enterprise security and compliance application designed to manage security scan reports and compliance activities across organizational towers. The application supports tracking and management of MPT, SAST/DAST, VAPT, and Digital Accessibility reports, providing centralized visibility into compliance status and security-related activities.',
    responsibilities: [
      'Worked on an enterprise Compliance Portal built using Drupal 10 and frontend technologies.',
      'Developed and customized application interfaces and Drupal-based functionality to support security and compliance workflows.',
      'Implemented dynamic graphs and visual reports to present scan results and provide visibility into compliance status.',
      'Integrated external APIs, including ServiceNow, to automate workflows and update scan statuses.',
      'Worked on frontend implementation and integrations using HTML, CSS, Bootstrap, JavaScript, and AJAX.',
      'Implemented a Generative AI-enabled agent that allows users to ask questions in natural language and receive answers based on information available within the application.',
      'Applied Natural Language Processing (NLP) capabilities to support user question understanding and application-data-based responses.',
      'Collaborated with stakeholders and development teams to enhance functionality and streamline compliance operations.',
    ],
    features: [
      'Drupal 10',
      'React.js',
      'Custom CMS Functionality',
      'REST API Integration',
      'ServiceNow Integration',
      'Dynamic Dashboards',
      'Data Visualization',
      'AJAX',
      'Generative AI Integration',
      'Natural Language Processing',
      'AI-Based Question Answering',
      'Application-Data-Based Responses',
    ],
  },
  {
    title: 'COFOP & Sysif - Training Management Applications',
    technology: 'React.js | Drupal',
    description:
      'Enterprise training management applications developed for Capgemini France users to support training-related operations and administrative workflows. The applications provide centralized interfaces for managing training information and associated business processes.',
    responsibilities: [
      'Contributed to the development and maintenance of React.js frontend applications.',
      'Developed reusable UI components to support application workflows and improve consistency across screens.',
      'Integrated RESTful APIs with .NET backend services to retrieve and submit training-related information.',
      'Implemented dynamic UI behavior and data-driven interfaces to support business requirements.',
      'Worked on frontend validations, API response handling, and application-level error handling.',
      'Collaborated with backend developers and business teams to understand requirements and deliver enhancements.',
      'Participated in debugging, testing, and resolving application issues.',
      'Implemented reusable Drupal components and customized functionality to support multiple application requirements.',
      'Utilized Drupal core capabilities such as Blocks, Views, Taxonomy, Webforms, and Services.',
      'Contributed to a multisite implementation supporting multiple internal applications.',
    ],
    features: [
      'React.js',
      'Drupal',
      'Component-Based Architecture',
      'REST API Integration',
      '.NET Backend Integration',
      'Dynamic UI',
      'Form Handling',
      'API Error Handling',
      'Drupal Blocks',
      'Views',
      'Taxonomy',
      'Webforms',
      'Drupal Services',
      'Multisite Implementation',
    ],
  },
  {
    title: 'WIPART & Mambo DAV - Project Costing and Approval Management',
    technology: 'Drupal 10',
    description:
      'Internal enterprise project costing and approval management applications designed to manage project-related costing information and approval cycles. The applications support project identification through project codes and facilitate costing submissions and associated approval processes.',
    responsibilities: [
      'Contributed to application development and enhancement for internal project costing and approval workflows.',
      'Worked on application functionality supporting project-code-based identification and costing-related information.',
      'Supported business workflows associated with project costing submissions and approval cycles.',
      'Worked on application interfaces and backend functionality to support internal business requirements.',
      'Collaborated with stakeholders to understand workflow requirements and deliver application enhancements.',
    ],
    features: [
      'Drupal 10',
      'PHP',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'Drupal APIs',
      'Project Costing',
      'Approval Workflows',
    ],
  },
  {
    title: 'Spain HR Portal - Multi Application HR Platform',
    technology: 'Drupal 10',
    description:
      'An enterprise HR portal developed for Capgemini Spain, hosting more than 20 internal applications supporting different employee and HR-related activities. The portal includes applications for work-from-home management, leave management, training management, and other internal processes.',
    responsibilities: [
      'Developed and customized Drupal-based functionality for an enterprise HR portal hosting multiple internal applications.',
      'Worked on a multisite implementation to support diverse application requirements within the HR portal ecosystem.',
      'Utilized Drupal core features, including Blocks, Views, Taxonomy, Webforms, and Services.',
      'Developed and customized reusable components to support different HR business processes.',
      'Configured content structures and Drupal site-building features to organize and manage application data.',
      'Collaborated with stakeholders to understand application requirements and deliver enhancements across the portal.',
    ],
    features: [
      'Drupal 10',
      'Multisite Architecture',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'JavaScript',
      'AJAX',
      'Drupal Blocks',
      'Views',
      'Taxonomy',
      'Webforms',
      'Drupal Services',
      'HR Application Management',
    ],
  },
  {
    title: 'ClientWatch - Strategic Account & Technology Roadmap Management',
    technology: 'Angular | Node.js',
    description:
      'A strategic enterprise application designed to manage client accounts, technology roadmaps, and business opportunities. The application helps teams identify high-value deals, align business strategies with industry trends, and map organizational capabilities to client requirements.',
    responsibilities: [
      'Contributed to the design and development of the application using Angular and modern frontend technologies.',
      'Developed user interfaces to support account management, technology roadmap tracking, and business opportunity workflows.',
      'Worked on application access management and frontend functionality to support business-specific requirements.',
      'Collaborated with stakeholders and cross-functional teams for requirement gathering, solution implementation, and troubleshooting.',
      'Integrated frontend functionality with backend application services and supported application enhancements.',
    ],
    features: [
      'Angular',
      'TypeScript',
      'Node.js Integration',
      'MySQL',
      'Enterprise UI Development',
      'Account Management',
      'Technology Roadmap Management',
      'Access Management',
      'Business Workflow Implementation',
    ],
  },
  {
    title: 'PEPSRH - Human Resource Management Application',
    technology: 'Drupal 8 / Drupal 9',
    description:
      'An HR management application developed for Capgemini France to manage employee-related processes, including performance reviews, interviews, and training information. The application supports HR teams in managing employee records and associated workflows through a centralized platform.',
    responsibilities: [
      'Led the migration of the application from Drupal 8 to Drupal 9, ensuring application continuity and data integrity.',
      'Developed and customized Drupal functionality to support evolving HR business requirements.',
      'Implemented new application features and enhanced existing modules using Drupal’s Hook system.',
      'Configured complex Drupal Views to display and manage employee-related information based on business requirements.',
      'Worked on backend application logic and database-related operations to support HR workflows.',
      'Customized frontend templates and interfaces using HTML, CSS, JavaScript, and Bootstrap.',
      'Participated in debugging, issue resolution, and application maintenance following the migration.',
    ],
    features: [
      'Drupal 8',
      'Drupal 9',
      'Drupal Migration',
      'Custom Module Development',
      'Drupal Hooks',
      'Drupal Views',
      'PHP',
      'MySQL',
      'HR Workflow Management',
      'Data Integrity',
      'Application Maintenance',
    ],
  },
  {
    title: 'WEBIT - Enterprise IT Assets & Network Management',
    technology: 'Drupal 8 / Drupal 9',
    description:
      'An enterprise IT asset and network management application developed for Capgemini France and Morocco to manage computer assets and VLAN network information. The application integrates with Cisco Identity Services Engine (ISE) and ServiceNow to retrieve and maintain infrastructure and user-related information while automating data synchronization and operational workflows.',
    responsibilities: [
      'Developed and customized Drupal 9 modules to implement application-specific functionalities and enterprise business workflows.',
      'Implemented custom Drupal services and backend logic to extend core functionality.',
      'Developed and customized Twig templates to create dynamic frontend interfaces using HTML5, CSS3, JavaScript, and Bootstrap.',
      'Integrated Cisco Identity Services Engine (ISE) APIs to retrieve computer asset and VLAN-related information.',
      'Integrated ServiceNow workflows to retrieve and maintain user-related information across enterprise systems.',
      'Worked on MySQL database operations, including data import, export, and application data maintenance.',
      'Configured cron jobs and scheduled tasks to automate recurring data synchronization and reporting processes.',
      'Participated in code reviews, application troubleshooting, production support, and issue resolution.',
      'Collaborated with cross-functional teams to implement enhancements and align application functionality with business requirements.',
    ],
    features: [
      'Drupal 9',
      'Custom Module Development',
      'Drupal Services',
      'Drupal Hooks',
      'Twig Theming',
      'PHP Backend Development',
      'MySQL Database Management',
      'REST API Integration',
      'Cisco ISE Integration',
      'ServiceNow Integration',
      'Cron Jobs',
      'Scheduled Automation',
      'Data Import / Export',
      'Enterprise System Integration',
      'Application Maintenance and Support',
    ],
  },
  {
    title: 'Bank Developer Portals - SBI, YES Bank, Axis Bank & ICICI Bank',
    technology: 'IBM API Connect | IBM DataPower | Drupal',
    description:
      'Enterprise API developer portals implemented for banking organizations to streamline API lifecycle management and developer engagement. The portals provide a centralized platform for developers and banking teams to discover, access, manage, and consume APIs while supporting API publishing, security, and governance workflows.',
    responsibilities: [
      'Worked on IBM API Connect developer portal implementations for SBI, YES Bank, Axis Bank, and ICICI Bank.',
      'Customized and configured developer portal interfaces to align with bank-specific requirements and branding.',
      'Worked with IBM API Connect portal capabilities to support API discovery, publishing, management, and consumption.',
      'Supported portal configuration and integration with IBM DataPower Gateway within the API management ecosystem.',
      'Worked on API documentation and developer-facing portal functionality to improve API discoverability and usability.',
      'Collaborated with teams to implement portal customizations and resolve application-related issues.',
    ],
    features: [
      'IBM API Connect',
      'IBM DataPower Gateway',
      'Drupal',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'JavaScript',
      'Swagger',
      'API Lifecycle Management',
      'API Discovery',
      'API Publishing',
      'Developer Portals',
      'API Security',
    ],
  },
  {
    title: 'Government Informational Websites - Make in India Initiative',
    technology: 'Drupal 8',
    description:
      'Government informational websites developed for multiple state government projects under the Make in India initiative. The websites provided public-facing information and digital services while following Government of India Guidelines for Indian Government Websites (GIGW).',
    responsibilities: [
      'Developed and customized government informational websites using Drupal and frontend web technologies.',
      'Implemented responsive website interfaces and customized themes to meet project-specific requirements.',
      'Followed GIGW guidelines to support accessibility, usability, and consistency across government websites.',
      'Worked on accessibility improvements to make website content more usable for people with visual impairments.',
      'Conducted website performance and accessibility checks using tools such as PowerMapper and GTmetrix.',
      'Collaborated with project teams to implement website enhancements and resolve functional and usability issues.',
    ],
    features: [
      'Drupal 8',
      'PHP',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'MySQL',
      'GIGW Guidelines',
      'Web Accessibility',
      'Responsive Design',
      'PowerMapper',
      'GTmetrix',
      'Website Performance Optimization',
    ],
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

    
      <section className="detailed-projects">
        <SectionHeading
          eyebrow="BEHIND THE WORK"
          title="Detailed Project Experience"
          description="Explore my contributions across enterprise applications, frontend development, CMS platforms, integrations, and AI-enabled solutions."
        />

        <div className="detailed-project-list">
          {detailedProjects.map((project, index) => (
            <details className="detailed-project-card" key={project.title}>
              <summary className="detailed-project-summary">
                <div className="detailed-project-info">
                  <span className="detailed-project-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{project.title}</h3>
                    <span className="detailed-project-tech">
                      {project.technology}
                    </span>
                  </div>
                </div>
                <span className="detailed-project-toggle">+</span>
              </summary>

              <div className="detailed-project-content">
                <div className="detailed-project-overview">
                  <h4>Project Overview</h4>
                  <p>{project.description}</p>
                </div>

                <div className="detailed-project-responsibilities">
                  <h4>Key Responsibilities & Technical Contributions</h4>
                  <ul>
                    {project.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="detailed-project-features">
                  <h4>Technology Stack & Features</h4>
                  <div className="tag-list">
                    {project.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
  </div>
  </>
  )  
}
