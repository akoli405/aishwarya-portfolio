
import { ArrowDownRight, ArrowUpRight, Code2, Layers3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="container home-page" id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" />
            OPEN TO THE RIGHT OPPORTUNITY
          </div>

          <p className="hero-kicker">HELLO, I'M AISHWARYA KOLI</p>

          <h1>
            Engineering web<br />
            <span className="gradient-text">experiences</span> with<br />
            purpose & precision.
          </h1>

          <p className="hero-description">
            Software Engineer with 8+ years of experience across
            enterprise web applications, combining frontend
            engineering with React and Angular and CMS expertise
            with Drupal.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">
              Explore my work <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-ghost" to="/contact">
              Let's connect <ArrowDownRight size={17} />
            </Link>
          </div>

          <div className="hero-meta">
            <span>BASED IN INDIA</span>
            <span className="meta-line" />
            <span>REACT · ANGULAR · DRUPAL</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="code-card">
            <div className="code-card-top">
              <span /><span /><span />
              <small>developer.ts</small>
            </div>

            <pre>
              <span className="code-purple">const</span>{' '}
              <span className="code-blue">developer</span> = {'{'}
              {'\n'}  name: <span className="code-green">'Aishwarya'</span>,
              {'\n'}  focus: [<span className="code-green">'React'</span>,
              {'\n'}    <span className="code-green">'Angular'</span>],
              {'\n'}  platform: <span className="code-green">'Drupal'</span>,
              {'\n'}  mindset: <span className="code-green">'Always learning'</span>
              {'\n'}{'}'}
            </pre>

            <div className="code-card-foot">
              <span className="status-dot" />
              Frontend engineering & web platforms
            </div>
          </div>

          <div className="floating-chip chip-top">
            <Code2 size={15} /> Frontend engineering
          </div>

          <div className="floating-chip chip-bottom">
            <Layers3 size={15} /> Drupal platforms
          </div>

          <div className="hero-spark">
            <Sparkles size={20} />
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <span className="eyebrow">A LITTLE ABOUT MY WORK</span>
        <p>
          I work across modern frontend applications and
          enterprise content platforms — translating business
          requirements into maintainable web experiences.
        </p>
        <Link to="/about" className="text-link">
          More about me <ArrowUpRight size={15} />
        </Link>
      </section>

      <section className="home-bottom">
        <div>
          <span className="eyebrow">WHAT I BRING</span>
          <h2>
            Fullstack depth.<br />
            <span className="muted-text">Platform perspective.</span>
          </h2>
        </div>

        <div className="mini-feature">
          <span>01</span>
          <b>React & Angular</b>
          <p>Component-driven frontend development and enterprise interfaces.</p>
        </div>

        <div className="mini-feature">
          <span>02</span>
          <b>Drupal development</b>
          <p>Experience across Drupal 8, 9 and 10 platforms.</p>
        </div>

        <div className="mini-feature">
          <span>03</span>
          <b>Enterprise delivery</b>
          <p>Experience across financial, HR, security and network domains.</p>
        </div>
      </section>
    </div>
  )
}