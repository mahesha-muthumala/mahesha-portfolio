import type { Portfolio } from "~/types/portfolio";

export const portfolio: Portfolio = {
  hero: {
    name: "Mahesha Muthumala",

    title: "Senior Software Engineer | Full Stack & Automation | Enterprise Solutions",

    summary:
      "I build enterprise workflow automation and full-stack applications with JavaScript/TypeScript, Java, Node.js and Vue/Nuxt. Based in Sri Lanka and open to remote and relocation opportunities.",

    profileImage: "/images/profile.jpeg",

    resume: "/cv/Mahesha_Muthumala_CV.pdf",

    socials: {
      linkedin: "https://linkedin.com/in/mahesha-muthumala",

      github: "https://github.com/mahesha-muthumala",

      facebook: "",

      medium: "https://mahe-sha.medium.com/"
    }
  },

  about: {
    heading: "Who I Am",

    description:
        "I\'m a Senior Software Engineer with 5+ years of experience building enterprise workflow automation and full-stack applications. My work spans JavaScript\/TypeScript, Java, Node.js, Vue\/Nuxt and XML technologies, from automation that handles high-volume document publishing to customer-facing web applications. I enjoy diagnosing complex integration problems, writing well-tested code, and mentoring other engineers. I\'m now looking for remote or relocation opportunities where I can keep solving practical engineering problems.",

    stats: [
        {
            value: "5+",
            label: "Years Experience"
        },
        {
            value: "15+",
            label: "Enterprise Customers"
        },
        {
            value: "5+",
            label: "Countries"
        }
    ]
  },

  skills: [
    {
      category: "Frontend",
      items: [
        "JavaScript",
        "TypeScript",
        "Vue.js",
        "Nuxt",
        "HTML5",
        "CSS3",
        "Tailwind CSS"
      ]
    },
    {
      category: "Backend & APIs",
      items: [
        "Node.js",
        "Java",
        "REST APIs",
        "API Integration",
        "System Integration"
      ]
    },
    {
      category: "Automation & Enterprise Systems",
      items: [
        "Workflow Automation",
        "XML",
        "XSLT",
        "XPath",
        "Adobe InDesign Server",
        "ExtendScript",
        "Enterprise Publishing Systems"
      ]
    },
    {
      category: "DevOps & Development Tools",
      items: [
        "Git",
        "GitHub",
        "GitHub Actions",
        "Jenkins",
        "CI/CD",
        "Postman",
        "VS Code"
      ]
    },
    {
      category: "AI/ML",
      items: [
        "TensorFlow/ Keras",
        "Google Gemini Api Integration"
      ]
    },
    {
      category: "Engineering Practices",
      items: [
        "Software Architecture",
        "Agile/Scrum",
        "Code Reviews",
        "Testing",
        "Technical Documentation",
        "Problem Solving",
        "Technical Leadership",
        "Mentoring",
        "Client Communication"
      ]
    }
  ],

  experience: [
    {
      company: "Typefi Systems",

      title: "Senior Software Engineer",

      startDate: "Apr 2025",

      endDate: "Jul 2026",

      responsibilities: [
        "Led the design and delivery of customer-specific publishing automation solutions for 15+ enterprise customers across 5+ countries, translating business requirements into estimates, prototypes and production releases.",
        "Acted as the technical point of contact for customer implementations, diagnosing and resolving complex integration and data-transformation issues.",
        "Contributed to core product development in JavaScript/TypeScript, Java and Vue/Nuxt, and took part in architecture discussions and technical design reviews.",
        "Mentored engineers through code reviews, pairing and knowledge-sharing sessions, helping them understand complex concepts and work more independently."
      ],

      technologies: [
        "JavaScript",
        "TypeScript",
        "Vue",
        "Nuxt",
        "Java",
        "ExtendScript"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Software Engineer",

      startDate: "Apr 2022",

      endDate: "Mar 2025",

      responsibilities: [
        "Built and maintained enterprise publishing applications and workflow automation solutions using JavaScript, Java, XML and XSLT, including automation and XML document-processing workflows that replaced manual production steps and handled very large, high-volume documents.",
        "Delivered customer-specific enhancements from requirements through release with QA, consultants and implementation teams, and resolved production issues across applications, data transformations and integrations, reducing recurring incidents and speeding up resolution.",
        "Wrote unit and integration tests and contributed to CI/CD pipelines (Git, Jenkins) and code reviews to improve release reliability."
      ],

      technologies: [
        "JavaScript",
        "Java",
        "XML",
        "XSLT",
        "Git",
        "Jenkins",
        "CI/CD"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Associate Software Engineer",

      startDate: "May 2021",

      endDate: "Mar 2022",

      responsibilities: [
        "Developed Java, XML and XSLT components and implemented customer change requests for enterprise publishing and automation workflows.",
        "Investigated, debugged and fixed software defects and production issues.",
        "Wrote unit and integration tests and took part in code reviews and release activities, working with senior engineers to deliver maintainable code."
      ],

      technologies: [
        "Java",
        "XML",
        "XSLT",
        "Jenkins"
      ]
    },

    {
      company: "Agaya Holdings",

      title: "Software Development & Application Support Intern",

      startDate: "Aug 2019",

      endDate: "Feb 2020",

      responsibilities: [
        "Contributed to Robotic Process Automation (RPA) solutions in the financial services domain.",
        "Wrote scripts and utilities to process OCR and ICR-generated data, reducing manual data entry."
      ],

      technologies: [
        "JavaScript"
      ]
    }
  ],

  projects: [
    {
      name: 'Fluentsil – AI English Speaking Coach',

      description: 'An AI-powered English speaking practice application for Sinhala-speaking learners. Integrates Google Gemini to provide interactive conversations, grammar corrections, Sinhala explanations, and retry-based learning. Includes voice interaction and persistent learning progress tracking.',

      technologies: [
          'Nuxt 4',
          'Vue 3',
          'TypeScript',
          'Tailwind CSS 4',
          'Google Gemini API',
          'Web Speech API',
          'LocalStorage'
      ],

      github: 'https://github.com/mahesha-muthumala/fluentsil',

      demo: 'https://fluentsil.vercel.app/',

      image: '/images/projects/fluentsil.png',

      featured: true
    },

    {
      name: "Publishing Workflow Automation",

      description:
        "Designed and implemented enterprise automation solutions for document creation and publishing workflows using Adobe InDesign scripting. Built JavaScript-based automation modules integrated with a core Java plugin engine to automate XML transformations, document composition, layout generation, and high-volume publishing processes.",

      technologies: [
        "Adobe InDesign",
        "JavaScript",
        "ExtendScript",
        "Java",
        "XML",
        "XSLT",
        "Git"
      ],

      image: "/images/projects/workflow.png",

      featured: true
    },

    {
      name: "Internal Customer Portal",

      description:
        "Contributed to the development of an internal customer portal built with Vue, Nuxt, and Node.js. Implemented and maintained specific frontend modules and collaborated on backend integrations to support publishing workflow and customer management features.",

      technologies: [
        "Vue.js",
        "Nuxt.js",
        "Node.js",
        "REST API",
        "Git"
      ],

      image: "/images/projects/dashboard.png",

      featured: true
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Software Engineering",

      institution: "University of Kelaniya",

      year: "2021",

      result: "Second Class Upper Division | GPA: 3.41",

      description:
        "Developed a strong foundation in software engineering, programming, software development methodologies, and computer science."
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
    linkedin: "https://linkedin.com/in/mahesha-muthumala",

    github: "https://github.com/mahesha-muthumala",

    facebook: "",

    medium: "https://mahe-sha.medium.com/"
  }
};