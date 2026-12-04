import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { site, services } from "../config.js";
import ProjectCard from "../components/ProjectCard.jsx";
import CircularCarousel from "../components/CircularCarousel.jsx";
import Hero3D from "../components/Hero3D.jsx";
import Aurora from "../components/reactbits/Aurora.jsx";
import BlurText from "../components/reactbits/BlurText.jsx";
import SpotlightCard from "../components/reactbits/SpotlightCard.jsx";

// Replace these with your own screenshots in client/public/images
const items = [
  { src: "/images/web.svg", alt: "A website layout on a browser window", title: "Websites", subtitle: "Web development" },
  { src: "/images/backend.svg", alt: "Stacked servers connected to a database", title: "Backends", subtitle: "Node and Django" },
  { src: "/images/marketing.svg", alt: "A rising bar chart with a trend line", title: "Growth", subtitle: "Digital marketing" },
  { src: "/images/api.svg", alt: "Curly braces representing an API", title: "APIs", subtitle: "REST and auth" },
  { src: "/images/mobile.svg", alt: "A mobile app screen", title: "Mobile apps", subtitle: "Flutter" },
  { src: "/images/search.svg", alt: "A magnifying glass over a chart", title: "Search", subtitle: "SEO" },
];

export default function Home() {
  const [activeId, setActiveId] = useState(services[0].id);
  const [projects, setProjects] = useState([]);
  const active = services.find((s) => s.id === activeId);

  useEffect(() => {
    api.getProjects().then((p) => setProjects(p.slice(0, 3))).catch(() => setProjects([]));
  }, []);

  return (
    <>
      <section className="hero3d">
        <div className="hero3d-bg" aria-hidden="true">
          <Aurora colorStops={["#2a45f0", "#7c3aed", "#ffc247"]} amplitude={1.1} blend={0.6} speed={0.6} />
        </div>

        <div className="hero3d-inner">
          <div className="hero3d-copy">
            <div role="heading" aria-level="1" className="hero3d-title">
              <BlurText text={site.tagline} trigger="load" delay={110} animateBy="words" direction="top" />
            </div>
            <p className="lead">
              I build the website, the backend behind it and the marketing that brings people in, so
              you deal with one person instead of three agencies.
            </p>
            <div className="actions">
              <Link to="/contact" className="btn btn-light">Start a project</Link>
              <Link to="/portfolio" className="btn btn-ghost">See my work</Link>
            </div>
          </div>

          <div className="hero3d-visual">
            <Hero3D activeId={activeId} onSelect={setActiveId} />
            <span className="hero3d-hint">Click a shape</span>
            <div className="hero3d-panel">
              <div className="hero3d-tabs" role="tablist" aria-label="Services">
                {services.map((s) => (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={s.id === activeId}
                    className={s.id === activeId ? "on" : ""}
                    onClick={() => setActiveId(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <h2>{active.title}</h2>
              <p>{active.summary} Typical turnaround: {active.timeline}.</p>
              <Link to={`/contact?service=${encodeURIComponent(active.label)}`}>Ask about this</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="band-inner">
          <h2>Three services, one point of contact</h2>
          <div className="grid three">
            {services.map((s) => (
              <SpotlightCard key={s.id} className="svc-card" theme="dark" spotlightColor="#5b7bff">
                <h3>{s.label}</h3>
                <p>{s.summary}</p>
                <Link to="/services">What is included</Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="showcase" aria-labelledby="showcase-title">
        <div className="showcase-head">
          <h2 id="showcase-title">What I build</h2>
          <p>Drag, swipe or use the arrow keys to look around.</p>
        </div>
        <div style={{ width: "100%", height: "560px", position: "relative" }}>
          <CircularCarousel
            items={items}
            preset="cylinder"
            intro="rise"
            cardWidth={220}
            aspectRatio={1}
            speed={14}
            captions
          />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section">
          <h2>Recent work</h2>
          <div className="grid three">
            {projects.map((p) => <ProjectCard key={p._id} project={p} />)}
          </div>
          <p className="more"><Link to="/portfolio">See all projects</Link></p>
        </section>
      )}

      <section className="cta">
        <h2>Have a project in mind?</h2>
        <p>Tell me what you need and I will reply within one business day with next steps and a fixed quote.</p>
        <Link to="/contact" className="btn btn-light">Start a project</Link>
      </section>
    </>
  );
}
