export const translations = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      services: "Layanan",
      experience: "Pengalaman",
      skills: "Keahlian",
      portfolio: "Proyek",
      contact: "Kontak",
    },
    hero: {
      headingLine1: "Web Developer,",
      headingLine2: "UI/UX Designer & QA.",
      subheading: "Berbasis di Jakarta",
      bio: "Hi, saya Reza Andikatama. Fresh graduate S1 Sistem Informasi Universitas Bina Sarana Informatika yang saat ini mencari kesempatan karir profesional di bidang Web Development, UI/UX & Quality Assurance.",
      cta: "Lihat karya saya",
    },
    services: {
      introLabel: "About",
      introText:
        "Membangun produk digital yang tidak hanya menarik secara visual, tetapi juga tangguh secara teknis. Berpengalaman mengembangkan aplikasi web berbasis microservices dan sistem operasional menggunakan React, Laravel, serta Docker. Dengan fondasi UI/UX dan Quality Assurance, saya menjembatani kebutuhan pengguna dan stabilitas sistem dalam setiap baris kode.",
      label: "Keahlian",
      heading: "Layanan Saya",
      items: [
        {
          title: "Web Developer",
          desc: "Mengembangkan web modern dari awal dengan fokus pada performa, kerapian kode, dan tampilan responsif berbasis Laravel, PHP, React, Tailwind, serta Bootstrap.",
          tags: ["Laravel", "PHP", "React", "Bootstrap", "Tailwind CSS"],
        },
        {
          title: "UI/UX Design",
          desc: "Merancang antarmuka yang intuitif dan estetis menggunakan Figma, mulai dari wireframe, prototyping, hingga design system yang siap diimplementasikan.",
          tags: ["Figma", "Wireframing", "Prototyping", "Web Desain", "Mobile App Desain"],
        },
        {
          title: "Quality Assurance (QA)",
          desc: "Melakukan pengujian perangkat lunak secara komprehensif, baik manual maupun otomatis, untuk mengidentifikasi bug lebih awal dan memastikan aplikasi berjalan optimal sebelum rilis.",
          tags: ["Manual Testing", "Automated Testing", "API Testing", "Postman"],
        },
      ],
    },
    skills: {
      label: "Kemampuan Saya",
      headingPart1: "Tools &",
      headingPart2: "Framework",
    },
    portfolio: {
      label: "Portofolio",
      heading: "Menampilkan",
      detailButton: "Detail",
      modalDesc: "Deskripsi Project",
      modalTechStack: "Tech Stack",
      modalGallery: "Galeri Project",
    },
    experience: {
      label: "Perjalanan Karier",
      heading: "Pengalaman Saya",
      detailButton: "Detail",
      modalDesc: "Deskripsi Pekerjaan",
      modalGallery: "Galeri & Dokumentasi",
    },
    contact: {
      label: "Kontak",
      heading: "Hubungi Saya",
      paragraph: "Silakan isi formulir di bawah untuk menghubungi saya untuk berkolaborasi. Atau telepon antara jam 9 pagi - 8 malam WIB, Senin sampai Jumat.",
      formName: "Nama",
      formEmail: "Email",
      formMessage: "Pesan",
      formSubmit: "Kirim",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      experience: "Experience",
      skills: "Skills",
      portfolio: "Portfolio",
      contact: "Contact",
    },
    hero: {
      headingLine1: "Web Developer,",
      headingLine2: "UI/UX Designer & QA.",
      subheading: "Based in Jakarta",
      bio: "Hi, I'm Reza Andikatama. I'm a fresh graduate with a Bachelor's degree in Information Systems from Bina Sarana Informatika University, currently seeking professional career opportunities in Web Development, UI/UX & Quality Assurance.",
      cta: "See my works",
    },
    services: {
      introLabel: "About",
      introText:
        "Building digital products that are visually refined and technically resilient. Experienced in developing microservices-based web applications and operational systems using React, Laravel, and Docker. Backed by a strong foundation in UI/UX and Quality Assurance, I bridge user needs and system reliability in every line of code.",
      skillsLabel: "EXPERTISE",
      label: "What I Do",
      heading: "My Expertise",
      items: [
        {
          title: "Web Developer",
          desc: "Crafting clean, responsive web applications from scratch turning design concepts into functional reality using Laravel, PHP, React, Tailwind, and Bootstrap.",
          tags: ["Laravel", "PHP", "React", "Bootstrap", "Tailwind CSS"],
        },
        {
          title: "UI/UX Design",
          desc: "Designing intuitive and aesthetic interfaces using Figma, from wireframes, prototyping, to a design system ready for implementation.",
          tags: ["Figma", "Wireframing", "Prototyping", "Web Design", "Mobile App Design"],
        },
        {
          title: "Quality Assurance (QA)",
          desc: "Performing comprehensive manual and automated testing to identify bugs early and ensure applications run optimally and bug-free before production release.",
          tags: ["Manual Testing", "Automated Testing", "API Testing", "Postman"],
        },
      ],
    },
    skills: {
      label: "My Specialization",
      headingPart1: "Tools &",
      headingPart2: "Framework",
    },
    portfolio: {
      label: "Portfolio",
      heading: "Showcase",
      detailButton: "Detail",
      modalDesc: "Project Description",
      modalTechStack: "Tech Stack",
      modalGallery: "Project Gallery",
    },
    experience: {
      label: "Career Path",
      heading: "My Experience",
      detailButton: "Detail",
      modalDesc: "Job Description",
      modalGallery: "Gallery & Documentation",
    },
    contact: {
      label: "Contact",
      heading: "Get In Touch",
      paragraph: "Please fill out the form below to contact me for collaboration. Or call between 9.00 a.m. and 8.00 p.m. WIB, Monday through Friday.",
      formName: "Name",
      formEmail: "Email",
      formMessage: "Message",
      formSubmit: "Submit",
    },
  },
} as const;

export type TranslationKeys = typeof translations.id;
