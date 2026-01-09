import React, { useState } from "react";
import "./App.css";

export default function App() {
   
    return (
        <>
            {/* NAVBAR */}
            <header className="navbar">
                <div className="navbar__logo">Cheryl Dev</div>
                <nav className="navbar__links">
                    <a href="#hero">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </nav>
            </header>

            <main>
                {/* HERO */}
                <section id="hero" className="hero">
                    <div className="hero__content">
                        <h1>Hi, I’m Cheryl</h1>
                        <p>Front-End & React Developer.</p>
                        <a href="#projects" className="hero__button">
                            View my work
                        </a>
                    </div>
                </section>

                {/* ABOUT */}
                <section id="about" className="about">
                    <h2>About me</h2>
                    <p>
                        I’m a developer who loves building clean, responsive UIs with React,
                        JavaScript, and modern web technologies.
                    </p>
                    <div className="about__skills">
                        <span>React</span>
                        <span>JavaScript</span>
                        <span>Node.js</span>
                        <span>CSS</span>
                    </div>
                </section>

                {/* PROJECTS */}
                <section id="projects" className="projects">
                    <h2>Projects</h2>
                    <div className="projects__grid">
                        {projects.map((project) => (
                            <div key={project.id} className="projects__card">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="projects__tech">
                                    {project.tech.map((t) => (
                                        <span key={t}>{t}</span>
                                    ))}
                                </div>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="projects__link"
                                >
                                    View project
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CONTACT */}
                <section id="contact" className="contact">
                    <h2>Contact</h2>
                    <form className="contact__form" onSubmit={handleSubmit}>
                        <label>
                            Name
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Email
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Message
                            <textarea
                                name="message"
                                rows="5"
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <button type="submit">Send</button>
                        {status && <p className="contact__status">{status}</p>}
                    </form>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="footer">
                <p>© {new Date().getFullYear()} Cheryl. All rights reserved.</p>
            </footer>
        </>
    );
}