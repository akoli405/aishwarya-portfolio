import { ArrowDownRight, ArrowUpRight, Code2, Layers3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="container home-page" id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> OPEN TO THE RIGHT OPPORTUNITY</div>
          <p className="hero-kicker">HELLO, I'M AISWARYA KOLI</p>
          <h1>Building digital<br /><span className="gradient-text">experiences</span> with<br />purpose & precision.</h1>
          <p className="hero-description">Frontend Engineer focused on creating thoughtful, scalable web experiences with React, Angular and modern frontend technologies.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">Explore my work <ArrowUpRight size={17} /></Link>
            <Link className="button button-ghost" to="/contact">Let's connect <ArrowDownRight size={17} /></Link>
          </div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span className="meta-line" /><span>FRONTEND ENGINEERING</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract portfolio visual">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="code-card">
            <div className="code-card-top"><span /><span /><span /><small>developer.ts</small></div>
            <pre><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}{'\n'}  name: <span className="code-green">'Aishwarya'</span>,{'\n'}  focus: <span className="code-green">'Frontend'</span>,{'\n'}  craft: [<span className="code-green">'React'</span>,{'\n'}    <span className="code-green">'Angular'</span>],{'\n'}  mindset: <span className="code-green">'Always learning'</span>{'\n'}{'}'}</pre>
            <div className="code-card-foot"><span className="status-dot" /> Available for meaningful challenges</div>
          </div>
          <div className="floating-chip chip-top"><Code2 size={15} /> Clean code</div>
          <div className="floating-chip chip-bottom"><Layers3 size={15} /> Thoughtful interfaces</div>
          <div className="hero-spark"><Sparkles size={20} /></div>
        </div>
      </section>
      <section className="intro-strip">
        <span className="eyebrow">A LITTLE ABOUT MY WORK</span>
        <p>I turn complex requirements into intuitive, maintainable interfaces — balancing engineering discipline with an eye for detail.</p>
        <Link to="/about" className="text-link">More about me <ArrowUpRight size={15} /></Link>
      </section>
      <section className="home-bottom">
        <div><span className="eyebrow">WHAT I BRING</span><h2>Engineering mindset.<br /><span className="muted-text">Human-first experiences.</span></h2></div>
        <div className="mini-feature"><span>01</span><b>Frontend development</b><p>Reusable UI, component architecture and responsive experiences.</p></div>
        <div className="mini-feature"><span>02</span><b>Product thinking</b><p>Turning business needs into clear, practical user journeys.</p></div>
        <div className="mini-feature"><span>03</span><b>Continuous growth</b><p>Curiosity, ownership and a commitment to better engineering.</p></div>
      </section>
    </div>
  )
}
