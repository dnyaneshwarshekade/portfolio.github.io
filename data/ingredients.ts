import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import type { IconType } from "react-icons";

// Define types for social links
export type SocialLink = {
  icon: IconType;
  href: string;
  label: string;
  color: string;
};

// Social links data
export const socialLinks: SocialLink[] = [
  { 
    icon: FaGithub, 
    href: "https://github.com/dnyaneshwarshekade", 
    label: "GitHub",
    color: "#333" 
  },
  { 
    icon: FaEnvelope, 
    href: "mailto:shekadednyaneshwar@outlook.com", 
    label: "Email",
    color: "#ea4335"
  },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/dnyaneshwarshekade",
    label: "LinkedIn",
    color: "#0077b5"
  }
];

// Terminal typewriter content
export const terminalContent = {
  delay: 20,
  cursor: "▋",
  content: [
    {
      type: "pause",
      duration: 1000
    },
    {
      type: "string",
      value: "<span class='text-green-500 dark:text-green-400'>dnyaneshwar@linux:</span>"
    },
    {
      type: "string",
      value: "<span class='text-blue-500 dark:text-blue-400'>~$</span> whoami<br>"
    },
    {
      type: "pause",
      duration: 250
    },
    {
      type: "string",
      value: "<span class='text-gray-700 dark:text-gray-300 font-semibold'>🚀 Cloud & DevOps Engineer</span><br>"
    },
    {
      type: "string",
      value: "<span class='text-red-500 dark:text-red-400'>Linux | Security | Infrastructure as Code</span><br><br>"
    },
    {
      type: "string",
      value: "<span class='text-green-500 dark:text-green-400'>dnyaneshwar@linux:</span>"
    },
    {
      type: "string",
      value: "<span class='text-blue-500 dark:text-blue-400'>~$</span> "
    }
  ]
};

// Resume file information
export const resumeInfo = {
  fileName: "Dnyaneshwar's-Resume.pdf",
  path: "/Dnyaneshwar's-Resume.pdf",
  lastUpdated: "April 2025"
};

// Project type for iframe-based projects
export type Project = {
  id: number;
  name: string;
  description: string;
  iframeUrl: string;
  githubUrl?: string;
  liveUrl?: string;
};

// Projects data (add your project iframe URLs here)
export const projects: Project[] = [
  {
    id: 1,
    name: "Project 1",
    description: "Description of your first project",
    iframeUrl: "dnyaneshwarshekade.github.io/servertools",
    githubUrl: "https://github.com/dnyaneshwarshekade/project1",
    liveUrl: "dnyaneshwarshekade.github.io/servertools"
  },
  {
    id: 2,
    name: "Project 2",
    description: "Description of your second project",
    iframeUrl: "https://example.com/project2",
    githubUrl: "https://github.com/username/project2",
    liveUrl: "https://project2.example.com"
  },
  {
    id: 3,
    name: "Project 3",
    description: "Description of your third project",
    iframeUrl: "https://example.com/project3",
    githubUrl: "https://github.com/username/project3",
    liveUrl: "https://project3.example.com"
  }
];

export default {
  socialLinks,
  terminalContent,
  resumeInfo,
  projects
};