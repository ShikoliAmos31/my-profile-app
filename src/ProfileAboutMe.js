import React from "react";

// Top Profile Section
const ProfileTop = () => (
  <section
    style={{
      maxWidth: 800,
      margin: "32px auto 24px auto",
      padding: 24,
      textAlign: "center",
      background: "lightgrey",
      borderRadius: 12,
      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    }}
  >
    {/* Profile Image */}
    <img
      src="profile1.jpg"
      alt="Amos Shikoli Mukasiali"
      style={{
        width: 300,
        height: 400,
        borderRadius: "50%",
        objectFit: "cover",
        marginBottom: 16,
        border: "4px solid #e0e0e0",
        background: "green",
      }}
    />
    {/* Name and Title */}
    <h1 style={{ margin: "16px 0 8px", fontSize: 32, fontWeight: 800 }}>
      Amos Shikoli Mukasiali
    </h1>
    <h2 style={{ margin: "8px 0", fontWeight: 500, color: "#374151" }}>
      Electrical Engineer Turned Software Developer
    </h2>
    <p style={{ fontSize: 18, margin: "10px 0 20px", color: "#585e68" }}>
      Passionate about bridging the gap between hardware and software,<br />
      creating innovative solutions through code and continuous learning.
    </p>
    <div style={{ fontSize: 17, marginBottom: 18 }}>
      <a href="mailto:amosshikoli@gmail.com" style={{ color: "#333", textDecoration: "none" }}>
        amosshikoli@gmail.com
      </a>
    </div>
    <a
      href="https://github.com/ShikoliAmos31"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-block",
        background: "blue",
        color: "#fff",
        padding: "12px 32px",
        borderRadius: 8,
        textDecoration: "none",
        fontSize: 17,
        fontWeight: "bold",
        marginBottom: 4,
        marginTop: 4,
        transition: "background 0.2s",
      }}
    >
      View Projects
    </a>
  </section>
);

// About Me Section
const skills = ["Critical Thinker", "Problem Solver", "Team Player"];

const featuredProjects = [
  {
    name: "FundiKazi",
    desc: "A platform connecting skilled workers with clients seeking services",
    stack: ["Django", "Python", "MySQL", "JavaScript"],
    url: "https://github.com/ShikoliAmos31/fundikazi-connect-kenya",
  },
  {
    name: "CarHaraka",
    desc: "Car marketplace application for buying and selling vehicles",
    stack: ["React.js", "MongoDB", "Node.js", "JavaScript"],
    url: "https://github.com/ShikoliAmos31/CarRental",
  },
];

const certifications = [
  {
    name: "Foundation of Machine Learning",
    org: "AWS",
    desc: "Core machine learning concepts and AWS ML services",
  },
  {
    name: "Generative AI",
    org: "Google & DataBrick",
    desc: "Advanced generative AI techniques and applications",
  },
  {
    name: "AI Starterkick",
    org: "ALX",
    desc: "Fundamentals of artificial intelligence and practical applications",
  },
];

const techStack = [
  "Python",
  "JavaScript",
  "React.js",
  "Django",
  "MongoDB",
  "MySQL",
  "Docker",
  "Git and Github",
  "Linux",
  "HTML/CSS",
  "NGINX",
  "REST and JSON APIs",
];

const AboutMe = () => (
  <section style={{ maxWidth: 800, margin: "auto", padding: 24 }}>
    <h2>About Me</h2>
    {/* Two-column flex for opposite each other */}
    < div style={{
      display: "flex",
      justifyContent: "space-between",
      gap: 32,
      flexWrap: "wrap"
    }}>
      <div style={{ flex: 1, minWidth: 260 }}>
    <h3>Electrical &amp; Electronic Engineer</h3>
    <p>
      With a strong foundation in electrical and electronic engineering, I bring a unique perspective to software development,
      understanding both the physical and digital aspects of technology.
    </p>
    <h3>Coding Enthusiast</h3>
    <p>
      What started as curiosity evolved into passion. I love solving complex problems through code and building applications that make a real difference in people's lives.
    </p>
    </div>
    </div>
    <h4>Key Strengths:</h4>
    <ul>
      {skills.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>

    <h3>My Development Journey</h3>
    <h4>Holberton ALX - Where It All Began</h4>
    <p>
      The Foundation of My Software Engineering Career
      <br />
      <br />
      My transformation from an Electrical Engineer to a Software Developer began with Holberton ALX.
      This intensive program didn't just teach me to code - it taught me to think like a software engineer.
      <br />
      <br />
      Through project-based learning and peer collaboration, I developed not only technical skills but also the problem-solving mindset that drives my continuous growth as a junior software engineer.
    </p>

    <h3>Featured Projects</h3>
    {featuredProjects.map((proj) => (
      <div key={proj.name} style={{ marginBottom: 16 }}>
        <a
          href={proj.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontWeight: "bold",
            fontSize: 17,
            color: "black",
            textDecoration: "none",
          }}
        >
          {proj.name}
        </a>
        <div>{proj.desc}</div>
        <div>
          <em>{proj.stack.join(", ")}</em>
        </div>
      </div>
    ))}

    <h3>Certifications</h3>
    {certifications.map((cert) => (
      <div key={cert.name} style={{ marginBottom: 12 }}>
        <strong>{cert.name}</strong> - {cert.org}
        <div>{cert.desc}</div>
      </div>
    ))}
    <p>
      <a
        href="https://www.linkedin.com/in/amosshikoli/"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Certificates on LinkedIn
      </a>
    </p>

    <h3>Technical Skills</h3>
    <h4>Technologies &amp; Frameworks</h4>
    <p>
      Continuously expanding my skillset through hands-on projects and certifications
    </p>
    <ul>
      {techStack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>

    <h3>Let's Connect</h3>
    <p>
      I'm always open to discussing new opportunities, collaborations, or just chatting about technology.
    </p>
    <ul>
      <li>
        <a
          href="https://www.linkedin.com/in/amosshikoli/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href="https://github.com/ShikoliAmos31"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </li>
      <li>
        <a href="mailto:amosshikoli@gmail.com">amosshikoli@gmail.com</a>
      </li>
      <li>
        <a
          href="https://twitter.com/amos_shikoli"
          target="_blank"
          rel="noopener noreferrer"
        >
           X (Twitter)
        </a>
      </li>
      <li>📞 +254711232072</li>
    </ul>
  </section>
);

export default function ProfileAboutMe() {
  return (
    <div style={{ minHeight: "100vh", background: "lightblue" }}>
      <ProfileTop />
      <AboutMe />
    </div>
  );
}