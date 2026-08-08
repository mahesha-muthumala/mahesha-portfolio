import type { Portfolio } from "~/types/portfolio";

export const portfolio: Portfolio = {
  hero: {
    name: "Mahesha Muthumala",

    title: "Senior Software Engineer | Full Stack Developer | Automation Engineer | Enterprise Systems",

    summary:
      "Senior Software Engineer with 5+ years of experience building enterprise software, workflow automation platforms, and scalable applications. Experienced in JavaScript, Java, Node.js, Vue, Nuxt, XML technologies, and system integrations, with a strong focus on designing reliable solutions that simplify complex business processes and deliver meaningful business value.",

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
        "I enjoy building software that simplifies complex workflows and improves operational efficiency. With experience in enterprise systems, workflow automation, and full-stack JavaScript development, I am passionate about solving challenging engineering problems and continuously learning new technologies.",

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
        "MongoDB"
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
        "JavaScript",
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
        "JavaScript",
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
    // {
    //   name: "Developer Portfolio",

    //   description:
    //       "A modern portfolio built using Nuxt 4, Vue 3, TypeScript and Tailwind CSS with reusable components and responsive design.",

    //   technologies: [
    //       "Nuxt",
    //       "Vue",
    //       "TypeScript",
    //       "Tailwind"
    //   ],

    //   github: "https://github.com/yourusername/portfolio",

    //   demo: "#",

    //   image: "/images/projects/portfolio.jpg",

    //   featured: true
    // },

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