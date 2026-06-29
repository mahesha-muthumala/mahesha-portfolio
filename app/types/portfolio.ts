export interface SocialLinks {
  linkedin: string
  github?: string
  facebook?: string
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
  description: string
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
}

export interface Project {
  name: string
  description: string
  technologies: string[]
  github?: string
  demo?: string
  image?: string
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
  achievements: string[]
  contact: Contact
}