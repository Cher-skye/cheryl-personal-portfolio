import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const sections = {
    home: useRef(null),
    about: useRef(null),
    projects: useRef(null),
    contact: useRef(null),
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;

      Object.entries(sections).forEach(([key, ref]) => {
        const el = ref.current;
        if (!el) return;

        if (
          scrollPos >= el.offsetTop &&
          scrollPos < el.offsetTop + el.offsetHeight
        ) {
          setActive(key);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fade-in animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll(".fade").forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className={dark ? "dark" : ""}>

      <link
        href="https://cdn.jsdelivr.net/npm/remixicon@4.7.0/fonts/remixicon.css"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Cheryl</h2>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a className={active === "home" ? "active" : ""} href="#home">Home</a></li>
          <li><a className={active === "about" ? "active" : ""} href="#about">About</a></li>
          <li><a className={active === "projects" ? "active" : ""} href="#projects">Works</a></li>
          <li><a className={active === "contact" ? "active" : ""} href="#contact">Contact</a></li>
        </ul>

        {/* Toggle Mode */}
        <label className="switch">
          <input
            type="checkbox"
            checked={dark}
            onChange={() => setDark(!dark)}
          />
          <span className="slider round"></span>
        </label>

        {/* Hamburger Menu */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </div>
      </nav>

      <div className="container">
        <section id="home" ref={sections.home} className="hero fade">
          <h1 className="hero-title gradient-text float-3d">PORTFOLIO</h1>
          <p className="tagline-1">Tri Ratna Vocational School • </p>
          <p className="tagline-2"> • Software Engineering</p>
          <img src="https://i.ibb.co.com/3y8N5cD9/Person-20251205073316.png" alt="profile" className="profile-img" />
        </section>

        <section id="about" ref={sections.about} className="about fade">
          <h2 className="judul">About Me</h2>
          <p> Greetings! My name is <b>Cheryl Faith</b>, can be called Cheryl. I'm a student from Tri Ratna Vocational School, in Jakarta, majoring in Software Engineering (RPL). </p>

          {/* Cards */}
          <div className="about-cards">
            <div className="about-card fade">
              <h3>Birthday 🎂</h3>
              <p>12 August 2010</p>
            </div>

            <div className="about-card fade">
              <h3>Skills 💫</h3>
              <p><i class="ri-html5-fill"></i> HTML <br /><i class="ri-javascript-fill"></i> JavaScript <br /><i class="ri-css3-fill"></i> CSS <br /><i class="ri-reactjs-line"></i> React <br /><i class="ri-layout-3-fill"></i> Web Designing</p>
            </div>

            <div className="about-card fade inte">
              <h3>Interests ❤️</h3>
              <p><i class="ri-computer-fill"></i> Programming <br /><i class="ri-brush-fill"></i> Drawing <br /><i class="ri-hand-heart-fill"></i> Handycrafts</p>
            </div>
          </div>
        </section>

        <section id="projects" ref={sections.projects} className="projects fade">
          <h2>My Works</h2>

          <div className="project-grid">

            <div className="project-card-img fade">
              <div className="project-img-wrapper">
                <img src="https://i.ibb.co.com/zWvmxn0L/Screenshot-2025-12-05-160614.png" />
                <button className="view-btn"><a className="vieww" href="https://app.bsd.education/share/o/rt7sbyus/">View Project</a></button>
              </div>
              <h3>Npc chatting web 🤖</h3>
              <p>13/05/2024 <br /> This is a project assigned to me, when I'm on grade 9.</p>
            </div>

            <div className="project-card-img fade">
              <div className="project-img-wrapper">
                <img src="https://i.ibb.co.com/B22GtrBs/20251205-155405.jpg" />
              </div>
              <h3>Sketch ✏️</h3>
              <p>21/08/2023 <br /> I like drawing and sketching, these are some of my sketch.</p>
            </div>

            <div className="project-card-img fade dig">
              <div className="project-img-wrapper">
                <img src="https://i.ibb.co.com/fzRJfSPF/Music.png" />
              </div>
              <h3>Digital drawing 📱</h3>
              <p>08/04/2025 <br /> This is a digital drawing I drew. She's listening music.</p>
            </div>

          </div>
        </section>

        <section id="contact" ref={sections.contact} className="contact fade">
          <h2>Contact Me</h2>
          <div className="social-icons">
            <a href="https://wa.me/6283822344320" target="_blank" rel="noopener noreferrer" className="icon whatsapp">
              <i className="fab fa-whatsapp"></i>
            </a>

            <a href="https://www.instagram.com/cheryl__faith/" target="_blank" rel="noopener noreferrer" className="icon instagram">
              <i className="fab fa-instagram"></i>
            </a>

            <a href="https://www.facebook.com/share/1bSViECGp7/" target="_blank" rel="noopener noreferrer" className="icon facebook">
              <i className="fab fa-facebook"></i>
            </a>

            <a href="https://github.com/Cher-skye" target="_blank" rel="noopener noreferrer" className="icon github">
              <i className="fab fa-github"></i>
            </a>
          </div>

          <form className="contact-form">
            <div className="row">
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
            </div>

            <textarea
              name="message"
              placeholder="Your Message to cherylfaith01@gmail.com"
              rows="5"
              required
            ></textarea>

            <button type="submit" className="contact-btn"><a href="mailto:cherylfaith01@gmail.com">Send email Message</a></button>
          </form>
        </section>

        <footer className="footer">
          <p>© 2025 Cheryl Faith, Tri Ratna Vocational School, Software Engineering Major. All rights reserved.</p>
        </footer>
      </div>
    </div>

  );
}

export default App;