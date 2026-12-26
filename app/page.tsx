import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Alumni Lemhannas",
    type: "WEB APPLICATION · MOBILE APPLICATION",
    description:
      "Platform web dan mobile untuk mendukung pengelolaan data alumni dan administrasi kelembagaan. Saya mengembangkan backend dan API, serta menangani autentikasi dan pengaturan hak akses Admin dan Superadmin.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Flutter"],
    href: "https://github.com/mchmdfsl/alumni-lemhannas-portfolio",
    label: "Baca dokumentasi proyek",
  },
  {
    number: "02",
    name: "Gloftech",
    type: "FREELANCE · COMPANY WEBSITE",
    description:
      "Pengembangan website perusahaan yang responsif, mencakup struktur halaman, navigasi, dan interaksi front-end. Saya juga melakukan sejumlah perbaikan untuk pengalaman pengguna dan pemeliharaan.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    href: "https://github.com/mchmdfsl/gloftech-portfolio",
    label: "Baca dokumentasi proyek",
  },
];

const skills = [
  { group: "LANGUAGES", items: "JavaScript · TypeScript · SQL · HTML · CSS" },
  { group: "BACKEND", items: "Node.js · REST API · Authentication · Authorization" },
  { group: "DATABASE", items: "PostgreSQL · Neon" },
  { group: "TOOLS", items: "Git · GitHub · Figma" },
  { group: "IN DEVELOPMENT", items: "Flutter · Dart" },
];

const experience = [
  {
    role: "Admin Legal",
    organization: "EasyLegal",
    detail: "Pengalaman administrasi legal dan pengelolaan dokumen.",
  },
  {
    role: "Admin Online",
    organization: "Kedai Bagaspati",
    detail: "Pengelolaan aktivitas toko online dan komunikasi pelanggan.",
  },
  {
    role: "Student Intern",
    organization: "STIE Pasundan",
    detail: "Pengalaman kerja praktik dalam lingkungan administrasi.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Mochamad Faisal, beranda">
          MF<span>.</span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#about">Tentang</a>
          <a href="#work">Proyek</a>
          <a href="#experience">Pengalaman</a>
          <a href="#contact">Kontak</a>
        </nav>
        <a className="header-link" href="https://github.com/mchmdfsl" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="eyebrow"><span className="status-dot" /> PORTFOLIO / 2026</div>
        <p className="hero-kicker">Halo, saya Mochamad Faisal.</p>
        <h1>
          I build useful
          <br />
          things for the <em>web.</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">
            Web &amp; Backend Developer yang berfokus pada pengembangan aplikasi,
            API, dan sistem berbasis data. Senang mengubah kebutuhan nyata
            menjadi solusi digital yang terstruktur.
          </p>
          <a className="text-link" href="#work">
            Lihat proyek pilihan <ArrowDownRight size={17} />
          </a>
        </div>
        <div className="hero-meta">
          <span>BASED IN INDONESIA</span>
          <span>WEB DEVELOPMENT / BACKEND</span>
          <span>OPEN TO OPPORTUNITIES</span>
        </div>
      </section>

      <section className="content-section section-shell" id="about">
        <div className="section-heading">
          <span className="section-index">01 / ABOUT</span>
          <h2>About <em>me.</em></h2>
        </div>
        <div className="about-grid">
          <p className="about-lead">
            Saya tertarik membangun produk digital yang bukan hanya berjalan,
            tetapi juga menyelesaikan masalah dengan cara yang masuk akal.
          </p>
          <div className="about-detail">
            <p>
              Saat ini saya menempuh pendidikan S1 Teknik Informatika di
              Universitas Nurtanio. Fokus pengembangan saya berada pada web
              development dan backend, mulai dari merancang API, mengelola data,
              hingga menerapkan autentikasi dan kontrol akses.
            </p>
            <p>
              Saya terbiasa belajar melalui proyek nyata, bekerja secara
              terstruktur, dan memperbaiki detail teknis secara bertahap.
              Pengembangan mobile dengan Flutter masih menjadi area belajar saya.
            </p>
            <div className="social-links">
              <a href="https://github.com/mchmdfsl" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <MoveUpRight size={13} />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn <MoveUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-shell" id="work">
        <div className="section-heading">
          <span className="section-index">02 / SELECTED WORK</span>
          <h2>Selected <em>projects.</em></h2>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-main">
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
              <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={project.label + ": " + project.name}>
                <span>{project.label}</span><ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>
        <p className="private-note">
          Catatan: source code dan materi internal proyek yang bersifat privat
          tidak dipublikasikan. Tautan di atas berisi dokumentasi portfolio.
        </p>
      </section>

      <section className="content-section section-shell" id="skills">
        <div className="section-heading">
          <span className="section-index">03 / TOOLKIT</span>
          <h2>Tools &amp; <em>skills.</em></h2>
        </div>
        <div className="skills-list">
          {skills.map((skill) => (
            <div className="skill-row" key={skill.group}>
              <span>{skill.group}</span>
              <p>{skill.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section section-shell" id="experience">
        <div className="section-heading">
          <span className="section-index">04 / BACKGROUND</span>
          <h2>Experience &amp; <em>education.</em></h2>
        </div>
        <div className="background-grid">
          <div>
            <p className="column-label">EXPERIENCE</p>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={item.organization}>
                  <span className="timeline-mark" />
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">{item.organization}</p>
                    <p className="timeline-detail">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div>
            <p className="column-label">EDUCATION</p>
            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-mark" />
                <div>
                  <h3>S1 Teknik Informatika</h3>
                  <p className="timeline-org">Universitas Nurtanio</p>
                  <p className="timeline-detail">2026 — Sekarang</p>
                </div>
              </article>
              <article className="timeline-item">
                <span className="timeline-mark" />
                <div>
                  <h3>Teknik Komputer</h3>
                  <p className="timeline-org">SMK Merdeka Bandung</p>
                  <p className="timeline-detail">Lulus 2025</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <span className="section-index">05 / CONTACT</span>
        <p className="contact-kicker">Punya ide atau kesempatan menarik?</p>
        <h2>Let&apos;s make<br /><em>something useful.</em></h2>
        <a className="contact-link" href="mailto:EMAIL_KAMU">
          Hubungi saya <Mail size={17} />
        </a>
        <div className="contact-socials">
          <a href="https://github.com/mchmdfsl" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13} /></a>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <span>© 2026 MOCHAMAD FAISAL</span>
        <span>DESIGNED &amp; BUILT WITH INTENTION.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}