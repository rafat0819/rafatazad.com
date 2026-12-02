import type { Metadata } from "next";
import Timeline from "@/components/Timeline";
import SkillExplorer from "@/components/SkillExplorer";
import { education, projects, roles, skillGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Career, education and skills of Rafat Azad.",
};

export default function About() {
  const items = [
    ...projects.map((p) => ({ label: p.title, href: `/projects/#${p.slug}`, tags: p.tags })),
    ...roles.map((r) => ({ label: `${r.org} (role)`, tags: r.tags })),
  ];

  return (
    <div className="container">
      <header className="page-head">
        <h1>About</h1>
        <p className="lede">
          I’m a project analyst at Powerledger, an Australian energy-tech company working on peer-to-peer energy
          trading, and I work remotely from Dhaka.
        </p>
      </header>

      <section className="section">
        <div className="prose">
          <p>
            My work there covers product ownership, forecasting and software engineering. I’m product owner and core
            developer on Transactive Lite (T-Lite), the company’s peer-to-peer energy trading platform.
          </p>
          <p>
            Before Powerledger I worked in business analysis and project management on clinical software and digital
            platforms. I have more than six years in the IT sector.
          </p>
          <p>
            In March 2027 I start an MRes at CQUniversity Australia. My research looks at how reliable deep learning
            forecasts for solar power are when conditions change.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Career</h2>
        <Timeline roles={roles} />
      </section>

      <section className="section">
        <h2>Education</h2>
        <ul className="list">
          {education.map((e) => (
            <li className="row" key={e.school}>
              <h3>{e.degree}</h3>
              <div>{e.school}</div>
              <div className="muted">{e.note}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <SkillExplorer groups={skillGroups} items={items} />
      </section>
    </div>
  );
}
