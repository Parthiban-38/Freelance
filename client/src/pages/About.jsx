import { Link } from "react-router-dom";
import { site } from "../config.js";

const skills = {
  "Front end": ["React", "JavaScript", "HTML and CSS", "Flutter"],
  "Back end": ["Node.js", "Express", "Django REST", "MongoDB", "PostgreSQL"],
  "Marketing": ["SEO", "Google Analytics", "Social media planning", "Content writing"],
};

export default function About() {
  return (
    <section className="page narrow">
      <h1>About {site.name}</h1>
      <p className="lead">
        I am a software developer who builds web, mobile and backend projects, and I help small
        businesses get found online.
      </p>
      <p>
        Most small businesses need a website, something to store their data and a way to attract
        customers. Instead of coordinating a designer, a developer and a marketer, you work with me
        directly. That keeps communication simple and the final result consistent.
      </p>
      <p>
        I explain decisions in plain language, share progress every week and write code that another
        developer can pick up later.
      </p>

      <h2>Skills</h2>
      <div className="skills">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul className="tags">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>

      <p className="more"><Link to="/contact" className="btn">Work with me</Link></p>
    </section>
  );
}
