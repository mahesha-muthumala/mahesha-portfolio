import type { Portfolio } from "~/types/portfolio";

export const portfolio: Portfolio = {
  hero: {
    name: "Mahesha Muthumala",

    title: "Senior Software Engineer | Enterprise Publishing & Workflow Automation",

    summary:
      "I'm a Senior Software Engineer with 5+ years of experience building enterprise publishing solutions, workflow automation systems and scalable software. I'm currently expanding my expertise into modern frontend development using Vue, Nuxt and TypeScript.",

    profileImage: "/images/profile.jpg",

    resume: "/cv/Mahesha_Muthumala_CV.pdf",

    socials: {
      linkedin: "https://linkedin.com/in/your-linkedin",

      github: "https://github.com/your-github",

      facebook: ""
    }
  },

  about: {
    description:
      "I specialize in developing enterprise software that automates complex publishing workflows. Throughout my career at Typefi Systems, I've worked on XML-based publishing solutions, automation pipelines, customer-specific implementations and workflow optimization. I enjoy learning new technologies and building clean, maintainable software."
  },

  skills: [
    {
      category: "Languages",
      items: [
        "JavaScript",
        "TypeScript",
        "Java",
        "XML",
        "XSLT"
      ]
    },

    {
      category: "Frontend",
      items: [
        "Vue.js",
        "Nuxt 3",
        "React",
        "HTML5",
        "CSS3",
        "Tailwind CSS"
      ]
    },

    {
      category: "Backend",
      items: [
        "Node.js"
      ]
    },

    {
      category: "Automation",
      items: [
        "Typefi",
        "ExtendScript",
        "Adobe InDesign Server",
        "Workflow Automation"
      ]
    },

    {
      category: "Tools",
      items: [
        "Git",
        "GitHub",
        "Jenkins",
        "CI/CD",
        "VS Code"
      ]
    }
  ],

  experience: [
    {
      company: "Typefi Systems",

      title: "Senior Software Engineer",

      startDate: "2025-04",

      endDate: null,

      responsibilities: [
        "Develop enterprise publishing workflow solutions.",
        "Design and implement automation features.",
        "Mentor junior engineers.",
        "Collaborate with international customers and engineering teams."
      ],

      technologies: [
        "Vue",
        "Node.js",
        "JavaScript",
        "TypeScript",
        "XML",
        "XSLT",
        "Jenkins"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Software Engineer",

      startDate: "2022-04",

      endDate: "2025-03",

      responsibilities: [
        "Developed publishing automation solutions.",
        "Implemented XML transformation workflows.",
        "Maintained enterprise applications.",
        "Delivered customer-specific software enhancements."
      ],

      technologies: [
        "JavaScript",
        "Node.js",
        "XML",
        "XSLT",
        "ExtendScript"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Associate Software Engineer",

      startDate: "2020-10",

      endDate: "2022-03",

      responsibilities: [
        "Implemented customer change requests.",
        "Resolved production issues.",
        "Supported enterprise software releases.",
        "Worked on XML publishing workflows."
      ],

      technologies: [
        "JavaScript",
        "XML",
        "XSLT",
        "Typefi"
      ]
    }
  ],

  projects: [
    {
      name: "Developer Portfolio",

      description:
        "A modern portfolio website built using Nuxt 3, Vue 3, TypeScript and Tailwind CSS.",

      technologies: [
        "Nuxt",
        "Vue",
        "TypeScript",
        "Tailwind CSS"
      ],

      github: "",

      demo: "",

      image: "/images/projects/portfolio.png"
    }
  ],

  achievements: [
    "Promoted from Associate Software Engineer to Senior Software Engineer.",
    "Developed enterprise workflow automation solutions for international publishing customers.",
    "Contributed to engineering best practices and mentoring junior developers."
  ],

  contact: {
    email: "maheshamuthumala@gmail.com",

    mobile: "+94 77 123 4567"
  }
};