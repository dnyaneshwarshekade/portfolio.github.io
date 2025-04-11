import type { IconType } from "react-icons";

// Core navigation/section definitions
export enum Section {
  "AboutMe" = "about-me",
  "Projects" = "projects",
  "WorkExperience" = "work-experience",
  "Skills" = "skills",
  "Education" = "education",
  "Certifications" = "certifications",
  "Blog" = "blog",
  "Languages" = "languages",
  "Music" = "music",
  "Resume" = "resume",
  "Contact" = "contact",
  "AboutRotW" = "aboutrotw",
  "Achievements" = "achievements",
  "Philantrophy" = "philantrophy",
  "Photography" = "photography",
  "Designs" = "designs",
}

export type SectionMap = Record<Section, { icon: IconType; title: string }>;

export type SectionArray = {
  id: Section;
  title: string;
  icon: IconType;
}[];

// Content types
export type Profile = {
  name: string;
  title: string;
  summary: string;
  profileImage: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
    // Other social platforms
  };
};

export type WorkExperience = {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate: string | null; // null indicates current position
  description: string;
  highlights: string[];
  technologies: string[];
  logo?: string;
};

export type Education = {
  id: number;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  logo?: string;
};

export type Project = {
  id: number;
  image: string;
  name: string;
  summary: string;
  tags: string[];
  link?: {
    web?: string;
    github?: string;
    demo?: string;
  };
  featured?: boolean;
};

export type Skill = {
  id: number;
  name: string;
  category: "Programming" | "Framework" | "Tool" | "Soft Skill" | "Other";
  proficiency: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  icon?: string;
};

export type Certification = {
  id: number;
  title: string;
  issuer: string;
  grade: string;
  date: string;
  certificateLink: string;
  logo?: string;
};

export type Language = {
  id: number;
  language: string;
  proficiency: "Native" | "Fluent" | "Intermediate" | "Basic";
  text: string;
  translation?: string;
};

export type Article = {
  id: number;
  title: string;
  description: string;
  url: string;
  public_reactions_count: number;
  social_image: string;
  published_at: string;
  tag_list: string[];
  featured?: boolean;
};

export type Philantrophy = {
  id: number;
  title: string;
  description: string;
  organization?: string;
  date?: string;
};

export type Achievement = {
  id: number;
  title: string;
  subtitle: string;
  date?: string;
};

// Media/social content types
export type InstagramMedia = {
  id: string;
  media_url: string;
  permalink: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | "REELS";
  caption?: string;
};

export type DribbbleShot = {
  id: number;
  title: string;
  html_url: string;
  images: {
    hidpi: string;
  };
  description?: string;
};

export type MusicTrack = {
  id: number;
  title: string;
  artist?: string;
  albumCover?: string;
  url: string;
  type: "Spotify" | "SoundCloud" | "YouTube" | "Other";
};

// Contact form type
export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};