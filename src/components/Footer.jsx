import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return <footer className="footer" id="contact">
    <div className="footer-brand"><strong>Smartlogix<span>Workforce</span></strong><p>People are the power behind every possibility.</p></div>
    <div><b>For employers</b><a href="/contact">Request talent</a><a href="#industries">Our industries</a></div>
    <div><b>For candidates</b><a href="/contact">Find work</a><Link to="/services">Explore services</Link></div>
    <div><b>Get in touch</b><a>+91 8005550198</a><a href="mailto:hello@smartlogixworkforce.com">hello@smartlogixworkforce.com</a></div>
    <small>© 2024 Smartlogix Workforce. Built for better work.</small>
  </footer>
}
export default Footer
