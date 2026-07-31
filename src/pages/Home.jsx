import { Link } from 'react-router-dom'
import './Home.css'

const highlights = [['24 hrs', 'Average placement time'], ['96%', 'Client satisfaction'], ['12k+', 'People placed yearly']]

function Home() {
  return <div className="home-page">
    <section className="hero-section">
      <div className="hero-copy"><p className="eyebrow">Your people partner</p><h1>The right people.<br /><em>Right when it matters.</em></h1><p className="hero-text">We connect ambitious businesses with dependable people—making every shift, project and permanent hire count.</p><div className="hero-actions"><a className="button primary" href="/contact">Hire great people <span>→</span></a><Link className="button secondary" to="/services">Explore our services</Link></div></div>
      <div className="hero-visual"><div className="sun"></div><div className="portrait"><div className="portrait-head"></div><div className="portrait-body"></div></div><div className="floating-card"><span className="check">✓</span><div><b>Vetted & ready</b><small>People you can count on</small></div></div><p className="visual-caption">Reliable talent. Real results.</p></div>
    </section>
    <section className="trust-bar"><p>Trusted by teams building what’s next</p><div><b>BRIGHTON</b><b>North<span>star</span></b><b>ORBIT</b><b>GRAHAM & CO.</b></div></section>
    <section className="overview"><div><p className="eyebrow">Staffing, simplified</p><h2>Good work starts with<br />a good <em>match.</em></h2></div><p className="overview-copy">Whether you need hands on deck today or the right long-term addition tomorrow, we make hiring feel less like a chore and more like a partnership.</p></section>
    <section className="highlights">{highlights.map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</section>
    <section id="industries" className="industry-callout"><p className="eyebrow">Built around your world</p><h2>Expertise across the<br />industries that move us.</h2><Link to="/services">See our staffing solutions <span>→</span></Link></section>
  </div>
}
export default Home
