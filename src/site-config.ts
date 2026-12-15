export const siteConfig = {
  name: "Belinda Tom",
  email: "belindahtom@gmail.com",
  cvFile: "https://drive.google.com/file/d/1dojGAwKdf6IN-n4gogjp86vLmNun79Zt/view?usp=sharing",
  fontStylesheet:
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Sora:wght@400;500;600;700;800&display=swap",
  links: {
    home: "#top",
    projectsSection: "#projects",
    contactSection: "#contact",
    navigation: [
      { label: "About", href: "#about", sectionId: "about" },
      { label: "Skills", href: "#skills", sectionId: "skills" },
      { label: "Projects", href: "#projects", sectionId: "projects" },
      { label: "Writeups", href: "#writeups", sectionId: "writeups" },
      { label: "Certifications", href: "#certifications", sectionId: "certifications" },
      { label: "CV", href: "#cv", sectionId: "cv" },
      { label: "Contact", href: "#contact", sectionId: "contact" },
    ],
    projects: {
      library: "https://github.com/BumbleTom/library-management-system",
      vulnReport: "https://github.com/BumbleTom/AfriLens-Report--Generator",
    },
    socials: {
      linkedin: "https://www.linkedin.com/in/belinda-t-awinja/",
      github: "https://github.com/BumbleTom",
    },
  },
} as const;