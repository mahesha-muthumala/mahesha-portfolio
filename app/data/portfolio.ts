import type { Portfolio } from "~/types/portfolio";

export const portfolio: Portfolio = {
  hero: {
    name: "Mahesha Muthumala",

    title: "Senior Software Engineer | Full Stack & Automation | Enterprise Solutions",

    summary:
      "Senior Software Engineer specializing in enterprise systems, workflow automation, and full-stack development. I build reliable solutions that simplify complex business processes and solve real-world engineering challenges.",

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
        "I enjoy building software that simplifies complex workflows and improves operational efficiency. With experience in enterprise systems, workflow automation, and full-stack development, I am passionate about solving challenging engineering problems, designing reliable solutions, and continuously learning new technologies. I enjoy turning complex business requirements into practical technical solutions and working collaboratively to deliver meaningful results.",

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
        "JavaScript (ES6+)",
        "TypeScript",
        "Vue.js",
        "Nuxt 3",
        "React",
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
      category: "Databases",
      items: [
        "MySQL",
        "MongoDB"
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
        "Designed and developed enterprise publishing and workflow automation solutions.",
        "Translated customer requirements into technical solutions, including solution estimates and prototypes.",
        "Acted as a technical point of contact for customer implementations and complex technical issues.",
        "Contributed to solution design, architecture discussions, code reviews, and core product development.",
        "Collaborated with international customers, consultants, product teams, and engineers to deliver reliable solutions.",
        "Mentored engineers through technical discussions, code reviews, and knowledge sharing."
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
        "Developed and maintained enterprise publishing applications and workflow automation solutions.",
        "Implemented customer-specific enhancements based on business and technical requirements.",
        "Developed JavaScript automation and XML-based document processing workflows.",
        "Investigated and resolved production issues across applications, data transformations, and integrations.",
        "Collaborated with QA, consultants, implementation teams, and developers throughout the software development lifecycle.",
        "Contributed to CI/CD, code reviews, testing, and continuous improvement initiatives."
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

      startDate: "Oct 2020",

      endDate: "Mar 2022",

      responsibilities: [
        "Developed software components supporting enterprise publishing and automation workflows.",
        "Implemented customer change requests and enhancements across existing applications.",
        "Worked with Java, XML, and XSLT to support document processing and publishing workflows.",
        "Investigated and resolved software defects and production issues.",
        "Contributed to testing, debugging, code reviews, and software release activities.",
        "Collaborated with senior engineers to develop reliable and maintainable solutions."
      ],

      technologies: [
        "Java",
        "XML",
        "XSLT",
        "Jenkins"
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