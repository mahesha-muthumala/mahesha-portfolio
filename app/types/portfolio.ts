export interface SocialLinks {
  linkedin: string
  github?: string
  facebook?: string
  medium: string
}

export interface Hero {
  name: string
  title: string
  summary: string
  profileImage: string
  resume: string
  socials: SocialLinks
}

export interface About {
    heading: string
    description: string

    stats: AboutStat[]
}

export interface AboutStat {
    value: string
    label: string
}

export interface SkillCategory {
  category: string
  items: string[]
}

export interface Experience {
  company: string
  title: string
  startDate: string
  endDate: string | null

  responsibilities: string[]

  technologies: string[]

  location?: string

  companyLogo?: string
}

export interface Project {
    name: string

    description: string

    technologies: string[]

    github?: string

    demo?: string

    image: string

    featured: boolean
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  result?: string;
  description?: string;
}

export interface Contact {
  email: string
  mobile: string
}

export interface Portfolio {
  hero: Hero
  about: About
  skills: SkillCategory[]
  experience: Experience[]
  projects: Project[]
  education: Education[]
  achievements: string[]
  contact: Contact
  socials: SocialLinks
}