import './App.css';
import profileImg from './images/profile.jpg';

function App() {
  return (
    <div className="portfolio">

      <nav className="nav">
        <div className="nav-logo">usman<span>.dev</span></div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="mailto:nawazusman928@gmail.com" className="nav-cta">Hire me</a>
      </nav>

      <section className="hero" id="about">
        <div className="hero-left">
          <div className="hero-badge">Open to internship</div>
          <h1 className="hero-name">Usman Nawaz</h1>
          <p className="hero-title">Web & Mobile Developer</p>
          <p className="hero-location">📍 Karachi, Pakistan</p>
          <div className="hero-btns">
            <a href="mailto:nawazusman928@gmail.com" className="btn btn-primary">Hire me</a>
            <a href="#projects" className="btn">View Projects</a>
          </div>
          <div className="hero-stats">
            <div><div className="stat-num">4</div><div className="stat-label">Projects</div></div>
            <div><div className="stat-num">9+</div><div className="stat-label">Technologies</div></div>
            <div><div className="stat-num">2</div><div className="stat-label">Platforms</div></div>
          </div>
        </div>
        <div className="hero-right">
          <img src={profileImg} alt="Usman Nawaz" className="hero-img" />
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-title">Skills</div>
        <div className="skills-wrap">
          {['React.js', 'JavaScript', 'HTML & CSS', 'Node.js', 'Express.js', 'SQLite', 'Flutter', 'Supabase', 'Git & GitHub'].map((skill, i) => (
            <div className="skill" key={i}>{skill}</div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-title">Projects</div>
        <div className="projects-grid">
          {[
            { icon: '✓', name: 'Todo App', desc: 'Full-stack task manager with priority levels, filters, and SQLite database.', tags: ['React', 'Node.js', 'SQLite'], link: 'https://github.com/usmankhi/todo-app' },
            { icon: '🌤️', name: 'Weather App', desc: 'Real-time weather and hourly forecast with dynamic temperature-based UI.', tags: ['React', 'REST API', 'OpenWeather'], link: 'https://github.com/usmankhi/weather-app' },
            { icon: '🛒', name: 'E-Commerce UI', desc: 'Product listing with search, category filter, cart, and checkout flow.', tags: ['React', 'CSS', 'State'], link: 'https://github.com/usmankhi/ecommerce-app' },
            { icon: '📝', name: 'Notes App', desc: 'Mobile notes app with Supabase auth and real-time cloud database sync.', tags: ['Flutter', 'Supabase', 'Dart'], link: 'https://github.com/usmankhi' },
          ].map((p, i) => (
            <div className="pcard" key={i}>
              <div className="pcard-top">
                <div className="pcard-icon">{p.icon}</div>
                <a href={p.link} target="_blank" rel="noreferrer" className="pcard-link">GitHub ↗</a>
              </div>
              <div className="pcard-name">{p.name}</div>
              <div className="pcard-desc">{p.desc}</div>
              <div className="pcard-tags">
                {p.tags.map((t, j) => <span className="ptag" key={j}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="section-title">Contact</div>
        <div className="contact-box">
          <h2>Let's work together</h2>
          <p>Looking for a motivated developer? I am available for internship opportunities.</p>
          <div className="contact-info">
            <div className="contact-chip">📧 nawazusman928@gmail.com</div>
            <div className="contact-chip">📞 +92 324 0080107</div>
            <div className="contact-chip">📍 Karachi, Pakistan</div>
          </div>
          <a href="mailto:nawazusman928@gmail.com" className="btn btn-primary">Send a message</a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-text">Usman Nawaz · 2026</div>
        <div className="footer-links">
          <a href="https://github.com/usmankhi" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://fiverr.com" target="_blank" rel="noreferrer">Fiverr</a>
        </div>
      </footer>

    </div>
  );
}

export default App;