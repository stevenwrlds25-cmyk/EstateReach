
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import "./App.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <span className="brand-mark">E</span>
        <span className="brand-name">ESTATEREACH</span>
      </Link>

      <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
        <a href="/#home" onClick={closeMenu}>Home</a>
        <a href="/#services" onClick={closeMenu}>Services</a>
        <a href="/#work" onClick={closeMenu}>Our Work</a>
        <a href="/#about" onClick={closeMenu}>About</a>
        <a href="/#contact" onClick={closeMenu}>Contact</a>
      </nav>

      <Link to="/login" className="nav-button" onClick={closeMenu}>
        Client Login <span>↗</span>
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="eyebrow">
          <span className="eyebrow-line" />
          REAL ESTATE GROWTH PARTNER
        </span>

        <h1>
          We turn properties
          <br />
          into <em>opportunities.</em>
        </h1>

        <p>
          Strategic marketing, creative storytelling and digital solutions
          that help real estate brands attract better clients and grow faster.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="primary-button">
            Start a Project <span>↗</span>
          </a>
          <a href="#work" className="text-button">
            Explore Our Work <span>↓</span>
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>01</strong>
            <span>Strategy first</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Creative execution</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Measurable growth</span>
          </div>
        </div>
      </div>

      <div className="hero-side-text">BUILDING DIGITAL VALUE</div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="intro section-padding">
      <div className="section-label">01 / INTRODUCTION</div>

      <div className="intro-content">
        <h2>
          Real estate deserves
          <br />
          more than <em>ordinary marketing.</em>
        </h2>

        <div className="intro-description">
          <p>
            In a competitive property market, visibility is everything.
            Your properties need to stand out, your brand needs to inspire
            confidence, and your marketing needs to bring results.
          </p>
          <p>
            EstateReach combines digital strategy, compelling visuals and
            modern technology to help real estate businesses build a stronger
            online presence.
          </p>
          <a href="#about" className="underlined-link">
            Discover EstateReach <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    number: "01",
    title: "Digital Marketing",
    description:
      "Strategic campaigns designed to increase visibility, generate leads and connect your property business with the right audience.",
    tags: ["Social Media", "Lead Generation", "Campaign Strategy"],
  },
  {
    number: "02",
    title: "Website Development",
    description:
      "Modern, responsive websites that present your properties professionally and turn visitors into potential clients.",
    tags: ["Web Design", "React Development", "Landing Pages"],
  },
  {
    number: "03",
    title: "Brand Strategy",
    description:
      "Build a recognisable real estate brand with consistent messaging, visual identity and a clear market position.",
    tags: ["Brand Identity", "Positioning", "Content Strategy"],
  },
  {
    number: "04",
    title: "Content Creation",
    description:
      "Professional digital content that showcases properties, communicates value and keeps your audience engaged.",
    tags: ["Social Content", "Property Promotion", "Creative Direction"],
  },
];

function Services() {
  return (
    <section className="services section-padding" id="services">
      <div className="section-label">02 / WHAT WE DO</div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR EXPERTISE</span>
          <h2>
            Everything your brand
            <br />
            needs to <em>move forward.</em>
          </h2>
        </div>

        <p>
          We bring marketing, technology and creative thinking together
          to create meaningful growth for real estate businesses.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-top">
              <span>{service.number}</span>
              <span className="service-arrow">↗</span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <div className="service-tags">
              {service.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const projects = [
  {
    number: "01",
    name: "The Modern Residence",
    category: "PROPERTY BRANDING",
    description: "A premium visual direction for a contemporary property brand.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    name: "Urban Living",
    category: "DIGITAL PRESENCE",
    description: "A digital concept for a modern residential development.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    name: "The Estate Collection",
    category: "PROPERTY MARKETING",
    description: "A creative concept focused on premium property presentation.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
];

function Portfolio() {
  return (
    <section className="portfolio section-padding" id="work">
      <div className="section-label">03 / SELECTED WORK</div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR PORTFOLIO</span>
          <h2>
            Ideas made
            <br />
            <em>to stand out.</em>
          </h2>
        </div>

        <p>
          A look at the type of digital experiences and creative direction
          we aim to deliver for ambitious property brands.
        </p>
      </div>

      <div className="portfolio-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <img src={project.image} alt={project.name} />
              <span className="project-number">{project.number}</span>
            </div>

            <div className="project-info">
              <div>
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>

      <p className="portfolio-note">
        Portfolio previews are visual concepts, not completed client case studies.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="section-label">04 / ABOUT ESTATEREACH</div>

      <div className="about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
            alt="Modern luxury property"
          />
          <div className="image-caption">
            <span>OUR APPROACH</span>
            <strong>Think bigger. Reach further.</strong>
          </div>
        </div>

        <div className="about-content">
          <span className="eyebrow">WHO WE ARE</span>

          <h2>
            We believe in
            <br />
            <em>growth with purpose.</em>
          </h2>

          <p>
            EstateReach is a digital growth agency focused on helping real
            estate businesses compete in an increasingly digital world.
          </p>

          <p>
            Our approach is simple: understand your business, identify
            opportunities and create digital experiences that help you
            reach the right people.
          </p>

          <div className="about-points">
            <div>
              <span>01</span>
              <strong>Clear strategy</strong>
            </div>
            <div>
              <span>02</span>
              <strong>Purposeful creativity</strong>
            </div>
            <div>
              <span>03</span>
              <strong>Growth-focused execution</strong>
            </div>
          </div>

          <a href="#contact" className="underlined-link">
            Work With Us <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, audience, goals and current challenges.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We develop a clear plan based on your objectives and opportunities.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "We design and develop the marketing assets and digital experiences.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "We review performance and identify ways to keep improving.",
  },
];

function Process() {
  return (
    <section className="process section-padding">
      <div className="section-label">05 / HOW WE WORK</div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR PROCESS</span>
          <h2>
            From first idea
            <br />
            to <em>real progress.</em>
          </h2>
        </div>

        <p>
          A straightforward process keeps every project focused,
          collaborative and aligned with your business goals.
        </p>
      </div>

      <div className="process-grid">
        {steps.map((step) => (
          <article className="process-card" key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent("New EstateReach project enquiry");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:hello@estatereach.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="section-label">06 / LET'S TALK</div>

      <div className="contact-grid">
        <div className="contact-content">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>

          <h2>
            Let's build
            <br />
            something <em>remarkable.</em>
          </h2>

          <p>
            Tell us about your business and what you want to achieve.
            Let's explore how we can help your real estate brand grow.
          </p>

          <div className="contact-email">
            <span>EMAIL US</span>
            <a href="mailto:hello@estatereach.com">
              hello@estatereach.com ↗
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            What do you need?
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Website Development">Website Development</option>
              <option value="Brand Strategy">Brand Strategy</option>
              <option value="Content Creation">Content Creation</option>
              <option value="Other">Something else</option>
            </select>
          </label>

          <label>
            Tell us about your project
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us what you have in mind..."
              rows="5"
              required
            />
          </label>

          <button type="submit" className="primary-button form-button">
            Send Enquiry <span>↗</span>
          </button>

          <small>
            This form opens your email application to send the enquiry.
          </small>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link to="/" className="brand">
          <span className="brand-mark">E</span>
          <span className="brand-name">ESTATEREACH</span>
        </Link>

        <p>Digital growth for ambitious real estate brands.</p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} EstateReach. All rights reserved.</span>
        <span>Built for growth.</span>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Login() {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <span className="brand-mark">E</span>
        <span className="brand-name">ESTATEREACH</span>
      </Link>

      <div className="auth-card">
        <span className="eyebrow">CLIENT PORTAL</span>
        <h1>Welcome back.</h1>
        <p>Sign in to access your client workspace.</p>

        <form onSubmit={(event) => {
          event.preventDefault();
          alert("Client login is a visual demo. Authentication has not been connected yet.");
        }}>
          <label>
            Email address
            <input type="email" placeholder="you@example.com" required />
          </label>

          <label>
            Password
            <input type="password" placeholder="Enter your password" required />
          </label>

          <button className="primary-button form-button" type="submit">
            Sign In <span>↗</span>
          </button>
        </form>

        <p className="auth-switch">
          New to EstateReach? <Link to="/register">Create an account</Link>
        </p>

        <button className="auth-back" onClick={() => navigate("/")}>
          ← Back to website
        </button>
      </div>
    </div>
  );
}

function Register() {
  return (
    <div className="auth-page">
      <Link to="/" className="brand auth-brand">
        <span className="brand-mark">E</span>
        <span className="brand-name">ESTATEREACH</span>
      </Link>

      <div className="auth-card">
        <span className="eyebrow">CLIENT PORTAL</span>
        <h1>Create an account.</h1>
        <p>Get started with your EstateReach client workspace.</p>

        <form onSubmit={(event) => {
          event.preventDefault();
          alert("Registration is a visual demo. Account creation has not been connected yet.");
        }}>
          <label>
            Full name
            <input type="text" placeholder="Your full name" required />
          </label>

          <label>
            Email address
            <input type="email" placeholder="you@example.com" required />
          </label>

          <label>
            Password
            <input type="password" placeholder="Create a password" required />
          </label>

          <button className="primary-button form-button" type="submit">
            Create Account <span>↗</span>
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <Link to="/" className="auth-back">
          ← Back to website
        </Link>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <span>404</span>
      <h1>Page not found.</h1>
      <Link to="/" className="primary-button">Return Home ↗</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
