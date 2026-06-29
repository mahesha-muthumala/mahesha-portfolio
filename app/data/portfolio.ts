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
    heading: "Who I Am",

    description:
        "I specialize in developing enterprise publishing software, workflow automation solutions and XML-based systems. I enjoy solving complex engineering problems while continuously learning modern frontend technologies.",

    stats: [
        {
            value: "5+",
            label: "Years Experience"
        },
        {
            value: "20+",
            label: "Enterprise Projects"
        },
        {
            value: "15+",
            label: "Technologies"
        }
    ]
  },

  skills: [
    {
      category: "Frontend",
      items: [
        "Vue.js",
        "Nuxt 3",
        "React",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "JavaScript",
        "TypeScript"
      ]
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Java",
        "REST APIs"
      ]
    },
    {
      category: "Publishing & Automation",
      items: [
        "XML",
        "XSLT",
        "XPath",
        "Adobe InDesign Server",
        "ExtendScript",
        "Workflow Automation"
      ]
    },
    {
      category: "DevOps & Tools",
      items: [
        "Git",
        "GitHub",
        "Jenkins",
        "CI/CD",
        "VS Code",
        "Postman"
      ]
    },
    {
      category: "Databases",
      items: [
        "MySQL",
        "SQL"
      ]
    },
    {
      category: "Soft Skills",
      items: [
        "Problem Solving",
        "Technical Leadership",
        "Agile/Scrum",
        "Client Communication",
        "Mentoring",
        "Team Collaboration"
      ]
    }
  ],

  experience: [
    {
      company: "Typefi Systems",

      title: "Senior Software Engineer",

      startDate: "Apr 2025",

      endDate: null,

      responsibilities: [
        "Lead the development of enterprise publishing workflow solutions.",
        "Design and implement scalable automation features.",
        "Mentor junior engineers and perform code reviews.",
        "Collaborate with international clients and cross-functional teams.",
        "Improve system performance and maintainability."
      ],

      technologies: [
        "Vue",
        "Nuxt",
        "TypeScript",
        "Java",
        "XML",
        "XSLT"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Software Engineer",

      startDate: "Apr 2022",

      endDate: "Mar 2025",

      responsibilities: [
        "Developed XML publishing automation workflows.",
        "Implemented customer-specific software enhancements.",
        "Maintained enterprise applications.",
        "Resolved production issues.",
        "Worked closely with QA and implementation teams."
      ],

      technologies: [
        "Java",
        "XML",
        "XSLT",
        "Git",
        "Jenkins"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Associate Software Engineer",

      startDate: "Oct 2020",

      endDate: "Mar 2022",

      responsibilities: [
        "Implemented customer change requests.",
        "Supported enterprise software releases.",
        "Worked on XML publishing workflows.",
        "Resolved production defects.",
        "Collaborated with senior developers."
      ],

      technologies: [
        "Java",
        "XML",
        "XSLT"
      ]
    }
  ],

  projects: [
    {
      name: "Developer Portfolio",

      description:
          "A modern portfolio built using Nuxt 4, Vue 3, TypeScript and Tailwind CSS with reusable components and responsive design.",

      technologies: [
          "Nuxt",
          "Vue",
          "TypeScript",
          "Tailwind"
      ],

      github: "https://github.com/yourusername/portfolio",

      demo: "#",

      image: "/images/projects/portfolio.jpg",

      featured: true
    },

    {
      name: "Publishing Workflow Automation",

      description:
          "Enterprise publishing workflow solution developed for automating XML-based publishing processes.",

      technologies: [
          "Java",
          "XML",
          "XSLT",
          "Git"
      ],

      image: "/images/projects/workflow.jpg",

      featured: true
    },

    {
      name: "Content Management Dashboard",

      description:
          "Internal dashboard for managing publishing workflows and monitoring production tasks.",

      technologies: [
          "Vue",
          "Node.js",
          "REST API"
      ],

      image: "/images/projects/dashboard.jpg",

      featured: true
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
  },

  socials: {
    linkedin: "https://linkedin.com/in/your-linkedin",

    github: "https://github.com/your-github",

    facebook: ""
  }
};