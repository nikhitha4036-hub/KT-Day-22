import { Link } from 'react-router-dom'
import './Services.css'

const services = [
  ['01', 'Temporary staffing', 'Flexible, dependable talent for busy seasons, special projects and every day in between.'],
  ['02', 'Permanent placement', 'Long-term hires matched not only to the role, but to your culture and direction.'],
  ['03', 'On-site workforce', 'A dedicated Nexus team to manage high-volume workforces right where the work happens.'],
]
const industries = ['Light industrial', 'Logistics & warehousing', 'Administrative', 'Skilled trades', 'Hospitality', 'Professional services']

function Services() { return <div className="services-page">
  <section className="services-hero"><p className="eyebrow">What we do</p><h1>Staffing that works<br /><em>the way you do.</em></h1><p>From one essential hire to a whole workforce, our solutions flex with your business and keep momentum moving forward.</p></section>
  <section className="service-list">{services.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{text}</p></div><a href="/contact" aria-label={`Learn more about ${title}`}>↗</a></article>)}</section>
  <section className="industries-section" id="industries"><div><p className="eyebrow">Specialized expertise</p><h2>We know the work<br />behind the work.</h2><p>Our focused teams understand the pace, skills and people that make each sector thrive.</p></div><div className="industry-grid">{industries.map((industry, index) => <div key={industry}><span>0{index + 1}</span><b>{industry}</b><i>→</i></div>)}</div></section>
  <section className="service-cta"><p className="eyebrow">Let’s find your fit</p><h2>Ready for a better<br />way to build your team?</h2><a href="/contact">Talk to a staffing expert <span>→</span></a><Link to="/">Back to home</Link></section>
</div> }
export default Services
