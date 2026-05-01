import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (!sectionId) {
      return;
    }

    const timer = setTimeout(() => {
      scrollToSection(sectionId);
      navigate(location.pathname, { replace: true, state: null });
    }, 120);

    return () => clearTimeout(timer);
  }, [location.pathname, location.state, navigate]);

  return (
    <div>
      <section id="home" className="hero-page">
        <div className="bg-grid"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="badge">
            <span className="dot"></span>
            Open to AI/ML Internships and Full-Time Roles
          </div>

          <h1>
            Anshika <span>Mishra</span>
          </h1>

          <p className="username">B.Tech CSE, 3rd Year, Mahindra University</p>

          <p className="desc">
            AI engineer focused on building real-world intelligent products across
            web, mobile, and voice systems with strong foundations in machine
            learning and backend engineering.
          </p>

          <div className="hero-buttons">
            <button
              type="button"
              className="secondary"
              onClick={() => scrollToSection("contact")}
            >
              Get In Touch
            </button>
          </div>

          <div className="socials">
            <a href="mailto:mishra.anshika0110@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
            <a href="tel:+917978187677" aria-label="Phone">
              <FaPhone />
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }} aria-label="Location">
              <FaMapMarkerAlt />
            </a>
          </div>

          <button
            type="button"
            className="scroll"
            onClick={() => scrollToSection("about")}
          >
            scroll
            <span>v</span>
          </button>
        </motion.div>
      </section>

      <section id="about" className="info-section">
        <h2>About Me</h2>
        <div className="about-layout">
          <div className="about-photo-slot">
            <img
              src="https://media.licdn.com/dms/image/v2/D4D03AQFi_wVZM-2R-g/profile-displayphoto-shrink_400_400/B4DZTXiRskHAAg-/0/1738782876022?e=1779321600&v=beta&t=_c3qJ62pl33aKSGmx2Qkvo8qpnToyKht_pOIAt6XmaM"
              alt="Anshika Mishra profile"
              className="about-photo-image"
            />
          </div>
          <p>
            I am a Computer Science student with hands-on experience in AI product
            development, LLM workflows, and scalable backend systems. I enjoy solving
            product problems where engineering meets human impact, especially in AI,
            education, wellbeing, and sustainability.
          </p>
        </div>
      </section>

      <section id="education" className="info-section">
        <h2>Education</h2>
        <div className="card-list">
          <article className="info-card">
            <h3>Mahindra University</h3>
            <p>B.Tech in Computer Science | Expected June 2027</p>
            <p>SGPA: 9.1</p>
            <p>
              Relevant modules: DSA, AI and ML, Theory of Computation, Digital Logic
              Design, Computer Architecture, Operating Systems, DBMS, Compiler Design,
              Applied Time Series Analysis.
            </p>
            <p>
              Clubs: Blockchain Club, 8 Counts Dance Society, Art Club.
            </p>
          </article>

          <article className="info-card">
            <h3>Sai International School</h3>
            <p>12th Board (CBSE) | 92.4% | May 2021 - June 2023</p>
          </article>

          <article className="info-card">
            <h3>Loyola School</h3>
            <p>10th Board (ICSE) | 96.2% | Mar 2011 - May 2021</p>
          </article>
        </div>
      </section>

      <section id="skills" className="info-section">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-chip">Languages: Java, C, C++, Python, SQL</div>
          <div className="skill-chip">Web: React.js, Vite, Node.js, Prisma, PostgreSQL, REST APIs</div>
          <div className="skill-chip">App: Flutter, Kotlin, Firebase</div>
          <div className="skill-chip">AI/ML: PyTorch, TensorFlow, NumPy, Pandas, Scikit-learn, Transformers, LLM APIs</div>
          <div className="skill-chip">Tools: Git, Docker, Power BI, MongoDB, Qdrant, Redis, SQLite, MATLAB</div>
          <div className="skill-chip">Languages Spoken: English, Hindi, Odiya, French</div>
        </div>
      </section>

      <section id="experience" className="info-section">
        <h2>Experience</h2>
        <div className="card-list">
          <article className="info-card">
            <h3>AI Intern - BotifyNow AI</h3>
            <p>August 2025 - Present</p>
            <p>
              Working with founders on an agentic AI product by implementing core
              features with FastAPI, third-party APIs, and advanced Python workflows.
              Improved system performance and scalability while building backend
              components using Redis, MongoDB, and Qdrant. Also contributed to a
              conversational voice AI model with LiveKit and Twilio.
            </p>
          </article>

          <article className="info-card">
            <h3>AI Intern - Quocent Pvt Ltd</h3>
            <p>June 2025 - August 2025</p>
            <p>
              Collaborated in a 3-member team to deliver AI models including chatbots
              and image-recognition systems, and built backend systems for AI web
              applications using Node.js, Prisma, and PostgreSQL.
            </p>
          </article>
        </div>
      </section>

      <section id="achievements" className="info-section">
        <h2>Honors and Awards</h2>
        <div className="card-list">
          <article className="info-card">
            <p>
              Scholarship for academic excellence worth INR 125000 (2021, 2022),
              Chairman&apos;s Club Scroll of Honour, Scholar Badge Recipient.
            </p>
            <p>Rajya Puraskar (Bharat Scouts and Guides), ICSE Board Topper.</p>
          </article>
        </div>
      </section>

      <section id="hobbies" className="info-section">
        <h2>Hobbies and Interests</h2>
        <div className="skills-grid">
          <div className="skill-chip">Professional Odissi Dance Performer</div>
          <div className="skill-chip">State-level Karate Bronze Medallist</div>
          <div className="skill-chip">Sustainability Advocate</div>
          <div className="skill-chip">Community Service</div>
        </div>
      </section>

      <section id="contact" className="info-section contact-section">
        <h2>Get In Touch</h2>
        <p>
          I am open to internships, collaborations, and AI-focused opportunities.
          Reach out and I will get back as soon as possible.
        </p>

        <div className="contact-grid">
          <a href="mailto:mishra.anshika0110@gmail.com" className="contact-card">
            <strong>Email</strong>
            <span>mishra.anshika0110@gmail.com</span>
          </a>

          <a href="tel:+917978187677" className="contact-card">
            <strong>Phone</strong>
            <span>+91 7978187677</span>
          </a>

          <div className="contact-card">
            <strong>Current Address</strong>
            <span>C/49, HIG Housing Board Colony, Baramunda, Bhubaneshwar, Odisha 751003</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
