import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
} from "lucide-react";

const siteBasePath = process.env.GITHUB_ACTIONS === "true" ? "/Portofolio" : "";

const projects = [
  {
    number: "01",
    name: "Sistem Informasi Alumni",
    type: "APLIKASI WEB · APLIKASI MOBILE",
    description:
      "Platform web dan mobile untuk mendukung pengelolaan data alumni dan administrasi kelembagaan. Saya mengembangkan backend dan API, serta menangani autentikasi dan pengaturan hak akses Admin dan Superadmin.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Flutter"],
    href: "https://github.com/mchmdfsl/alumni-lemhannas-portfolio",
    label: "Lihat repository",
  },
  {
    number: "02",
    name: "Gloftech",
    type: "FREELANCE · COMPANY WEBSITE",
    description:
      "Pengembangan website perusahaan yang responsif, mencakup struktur halaman, navigasi, dan interaksi front-end. Saya juga melakukan sejumlah perbaikan untuk pengalaman pengguna dan pemeliharaan.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    href: "https://github.com/mchmdfsl/gloftech-portfolio",
    label: "Lihat repository",
  },
];

const skills = [
  { group: "BAHASA PEMROGRAMAN", items: "JavaScript · TypeScript · SQL · HTML · CSS" },
  { group: "PENGEMBANGAN BACKEND", items: "Node.js · REST API · Authentication · Authorization" },
  { group: "BASIS DATA", items: "PostgreSQL · Neon" },
  { group: "PERANGKAT", items: "Git · GitHub · Figma" },
  { group: "SEDANG DIPELAJARI", items: "Flutter · Dart" },
];

const experience = [
  {
    role: "Admin Legal",
    organization: "EasyLegal",
    detail:
      "Mengolah dan merapikan data menggunakan Microsoft Excel untuk mendukung kebutuhan administrasi legal, serta menyiapkan dokumen PDF berbranding untuk klien bisnis.",
    period: "Jan 2026 — Agu 2026",
    focus: ["Microsoft Excel", "Pengolahan data", "Dokumen PDF"],
  },
  {
    role: "Admin Online",
    organization: "Kedai Bagaspati",
    detail:
      "Mengelola toko e-commerce, membuat konten dan desain logo untuk pelanggan, membangun website berbasis WordPress, serta menangani administrasi dan komunikasi pelanggan secara online.",
    period: "Jun 2025 — Des 2025",
    focus: ["E-commerce", "WordPress", "Konten & komunikasi"],
  },
  {
    role: "Student Intern",
    organization: "STIE Pasundan",
    detail:
      "Mengelola jaringan internet kampus dan membantu perbaikan perangkat komputer untuk mendukung kelancaran operasional.",
    period: "Agu 2024 — Des 2024",
    focus: ["Jaringan komputer", "Troubleshooting", "Dukungan teknis"],
  },
];

const supportingExperience = [
  {
    title: "Administrasi & dokumentasi",
    detail: "Terbiasa menangani dokumen dan pekerjaan administratif secara terstruktur.",
  },
  {
    title: "Pengelolaan data",
    detail: "Pengalaman menggunakan spreadsheet untuk membantu pencatatan dan pengolahan data.",
  },
  {
    title: "Website & konten digital",
    detail: "Pernah mengerjakan website berbasis WordPress serta kebutuhan konten visual.",
  },
  {
    title: "Komunikasi pelanggan",
    detail: "Memiliki pengalaman berkomunikasi dengan pelanggan dalam aktivitas toko online.",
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
          <a href="#about">Tentang saya</a>
          <a href="#work">Proyek</a>
          <a href="#design">Desain</a>
          <a href="#experience">Pengalaman</a>
          <a href="#contact">Kontak</a>
        </nav>
        <a className="header-link" href="https://github.com/mchmdfsl" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="eyebrow"><span className="status-dot" /> PORTFOLIO / 2026</div>
        <p className="hero-kicker">Mahasiswa Teknik Informatika · Mencari kesempatan magang</p>
        <h1>
          Aspiring Software
          <br />
          <em>Developer.</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">
            Mahasiswa Teknik Informatika yang sedang mencari kesempatan magang
            di bidang software development. Saya tertarik pada pengembangan web,
            backend, API, dan pengelolaan data, serta senang belajar lewat proyek
            yang menyelesaikan kebutuhan nyata.
          </p>
          <div className="hero-actions">
            <a className="text-link" href="#work">
              Lihat proyek pilihan <ArrowDownRight size={17} />
            </a>
            <a className="cv-download" href={`${siteBasePath}/portfolio-assets/CV_Mochamad_Faisal.pdf`} download="CV-Mochamad-Faisal.pdf">
              Unduh CV <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="hero-meta">
          <span>BERDOMISILI DI INDONESIA</span>
          <span>TERBUKA UNTUK MAGANG PENGEMBANGAN PERANGKAT LUNAK</span>
          <span>PROYEK PENGEMBANGAN PILIHAN</span>
        </div>
      </section>

      <section className="content-section section-shell" id="about">
        <div className="section-heading">
          <span className="section-index">01 / TENTANG</span>
          <h2>Tentang <em>saya.</em></h2>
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
              Saya juga membawa pengalaman administrasi, pengelolaan data, dan
              komunikasi pelanggan ke dalam cara saya memahami kebutuhan
              pengguna. Pengembangan mobile dengan Flutter masih menjadi area
              belajar saya.
            </p>
            <div className="social-links">
              <a href="https://github.com/mchmdfsl" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <MoveUpRight size={13} />
              </a>
              <a href="https://www.linkedin.com/in/mochamadfaisall/" target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn <MoveUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-shell" id="work">
        <div className="section-heading">
          <span className="section-index">02 / PROYEK PILIHAN</span>
          <h2>Proyek <em>pilihan.</em></h2>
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
        <div className="project-gallery" aria-label="Tangkapan layar Sistem Informasi Alumni">
          <div className="gallery-heading">
            <span className="project-type">TAMPILAN APLIKASI</span>
            <span>Web · Sistem Informasi Alumni</span>
          </div>
          <figure>
            <Image src={`${siteBasePath}/portfolio-assets/1-login-1920x1080.png`} alt="Halaman login Sistem Informasi Alumni" width={1920} height={1080} unoptimized />
            <figcaption>01 / Halaman login</figcaption>
          </figure>
          <figure>
            <Image src={`${siteBasePath}/portfolio-assets/2-dashboard-1920x1080.png`} alt="Dashboard administrator Sistem Informasi Alumni" width={1920} height={1080} unoptimized />
            <figcaption>02 / Dashboard administrator</figcaption>
          </figure>
          <figure>
            <Image src={`${siteBasePath}/portfolio-assets/3-buku-alumni-1920x1080.png`} alt="Halaman Buku Alumni dengan daftar dan informasi alumni" width={1920} height={1080} unoptimized />
            <figcaption>03 / Buku Alumni</figcaption>
          </figure>
        </div>
        <p className="private-note">
          Source code dan informasi internal proyek tidak dipublikasikan.
          Tangkapan layar ditampilkan sebagai gambaran antarmuka aplikasi.
        </p>
      </section>

      <section className="content-section section-shell case-study-section" id="case-study">
        <div className="section-heading">
          <span className="section-index">03 / STUDI KASUS</span>
          <h2>Di balik <em>pengembangan.</em></h2>
        </div>
        <div className="case-study-intro">
          <div>
            <p className="project-type">SISTEM INFORMASI ALUMNI · WEB &amp; MOBILE</p>
            <h3>Menghubungkan layanan alumni dan kebutuhan administrasi dalam satu platform.</h3>
          </div>
          <p>
            Proyek ini berangkat dari kebutuhan untuk mengelola data alumni,
            layanan akun, dan alur administrasi melalui sistem digital yang
            dapat diakses dari web maupun perangkat mobile.
          </p>
        </div>
        <div className="case-study-grid">
          <article>
            <span>01 / TANTANGAN</span>
            <h4>Kebutuhan yang beragam</h4>
            <p>
              Data alumni dan proses administrasi membutuhkan struktur yang
              jelas. Pengguna alumni dan administrator juga memiliki kebutuhan
              serta tingkat akses yang berbeda.
            </p>
          </article>
          <article>
            <span>02 / PENDEKATAN</span>
            <h4>Alur dan akses terstruktur</h4>
            <p>
              Platform dibangun dengan layanan web dan mobile, API di sisi
              server, basis data relasional, serta autentikasi dan otorisasi
              berdasarkan peran pengguna.
            </p>
          </article>
          <article>
            <span>03 / KONTRIBUSI SAYA</span>
            <h4>Backend dan integrasi</h4>
            <p>
              Saya mengembangkan backend dan API, mengintegrasikan PostgreSQL,
              serta mengerjakan alur login, session, dan pembatasan akses
              Admin maupun Superadmin.
            </p>
          </article>
          <article>
            <span>04 / PEMBELAJARAN</span>
            <h4>Pengembangan berkelanjutan</h4>
            <p>
              Proyek ini memperkuat pemahaman saya tentang pengelolaan data,
              keamanan akses, pengujian, dan koordinasi kebutuhan antara
              antarmuka web dan mobile.
            </p>
          </article>
        </div>
        <p className="private-note">
          Deskripsi ini merupakan ringkasan portfolio. Detail implementasi,
          data pengguna, dan source code tetap berada di lingkungan privat.
        </p>
      </section>

      <section className="content-section section-shell" id="design">
        <div className="section-heading">
          <span className="section-index">04 / DESAIN</span>
          <h2>Desain &amp; <em>Figma.</em></h2>
        </div>
        <div className="design-grid">
          <div className="design-statement">
            <span className="design-label">EKSPLORASI UI / UX</span>
            <h3>Antarmuka yang baik dimulai dari memahami pengguna.</h3>
          </div>
          <div className="design-copy">
            <p>
              Saya menggunakan Figma untuk mengeksplorasi struktur antarmuka
              dan menyusun pengalaman pengguna sebelum masuk ke tahap
              implementasi. Saya pernah mengerjakan rancangan UI/UX untuk
              Platform Pembelajaran Interaktif dengan pendekatan
              pembelajaran berbasis masalah (Problem-Based Learning).
            </p>
            <div className="design-steps">
              <span>01 <b>Pahami</b><small>Memahami kebutuhan pengguna</small></span>
              <span>02 <b>Susun</b><small>Menyusun alur dan hierarki</small></span>
              <span>03 <b>Eksplorasi</b><small>Mengeksplorasi tampilan di Figma</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-shell" id="skills">
        <div className="section-heading">
          <span className="section-index">05 / KEAHLIAN</span>
          <h2>Keahlian &amp; <em>perangkat.</em></h2>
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
          <span className="section-index">06 / LATAR BELAKANG</span>
          <h2>Pengalaman &amp; <em>pendidikan.</em></h2>
        </div>
        <div className="background-grid">
          <div>
            <p className="column-label">PENGALAMAN KERJA</p>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={item.organization}>
                  <span className="timeline-mark" />
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">{item.organization}</p>
                    <p className="timeline-period">{item.period}</p>
                    <p className="timeline-detail">{item.detail}</p>
                    <div className="experience-tags">
                      {item.focus.map((focus) => <span key={focus}>{focus}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="column-label supporting-label">PENGALAMAN PENDUKUNG</p>
            <div className="supporting-list">
              {supportingExperience.map((item) => (
                <article className="supporting-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <p className="column-label">PENDIDIKAN</p>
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

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <span className="section-index">07 / KONTAK</span>
          <div className="contact-layout">
            <div>
              <p className="contact-kicker">Punya ide, proyek, atau kesempatan menarik?</p>
              <h2>Mari buat<br /><em>sesuatu yang bermanfaat.</em></h2>
            </div>
            <div className="contact-aside">
              <p>
                Saya terbuka untuk kesempatan magang, kolaborasi, dan diskusi
                seputar pengembangan software. Silakan hubungi saya melalui
                email atau temukan profil profesional saya di bawah ini.
              </p>
              <div className="contact-links">
                <a className="contact-link" href="mailto:mochamadf413@gmail.com">
                  <Mail size={17} /> Kirim email <ArrowUpRight size={17} />
                </a>
                <a className="contact-link" href="https://www.linkedin.com/in/mochamadfaisall/" target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={17} />
                </a>
                <a className="contact-link" href="https://github.com/mchmdfsl" target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={17} />
                </a>
              </div>
              <span className="contact-note">MOCHAMADF413@GMAIL.COM</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <span>© 2026 MOCHAMAD FAISAL</span>
        <a href="#home">KEMBALI KE ATAS ↑</a>
      </footer>
    </main>
  );
}