import type { Portfolio } from "~/types/portfolio";

export const portfolio: Portfolio = {
  hero: {
    name: "Mahesha Muthumala",

    title: "Senior Software Engineer | Full Stack & Automation | Enterprise Solutions",

    summary:
      "Senior Software Engineer with 5+ years of experience in enterprise publishing software, document and workflow automation, and customer-facing professional services.",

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
        "I\'m a Senior Software Engineer with 5+ years of experience in enterprise publishing software, document and workflow automation, and customer-facing professional services. I enjoy diagnosing complex integration problems and writing well-tested code. I\'m now looking for opportunities where I can keep solving practical engineering problems.",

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
            value: "1",
            label: "live AI project"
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
        "Sole owner of JavaScript/ExtendScript solutions on a Java-based publishing platform, supporting onboarding and existing workflows for 15+ enterprise customers.",
        "Estimated effort, researched feasibility and proposed solutions for new customers and sales prospects with solution consultants, contributing to successful prospect engagements.",
        "Wrote ExtendScript/JavaScript automation to apply customer rules to InDesign documents of up to thousands of pages, keeping processing time low.",
        "Diagnosed and fixed complex defects in legacy technology, often needing multi-day investigation, and advised other teams on scripting and integration issues."
      ],

      technologies: [
        "JavaScript",
        "ExtendScript"
      ]
    },

    {
      company: "Typefi Systems",

      title: "Software Engineer",

      startDate: "Apr 2022",

      endDate: "Mar 2025",

      responsibilities: [
        "Resolved hundreds of customer-facing professional services tickets covering XML/XSLT conversion and document-format conversion plugins (Java, XSLT, Gradle), and automated testing and deployments with GitHub Actions.",
        "Moved to the JavaScript team and maintained the pure-JavaScript engine that converts XML content into InDesign documents: fixed bugs, made improvements and added automated test cases.",
        "Extended an internal Vue.js/Node.js dashboard to show customer licence usage."
      ],

      technologies: [
        "JavaScript",
        "Java",
        "XML",
        "XSLT",
        "Vue",
        "Nuxt",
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
        "Wrote XSLT transformations converting customer XML into the platform’s proprietary XML format, with automated Jenkins tests.",
        "Joined R&D and helped rewrite a bi-directional document conversion plugin (Java, XSLT, Gradle), working with a distributed team."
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