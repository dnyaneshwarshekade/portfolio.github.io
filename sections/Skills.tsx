import { useState } from 'react';
import { FaChartLine, FaCloud, FaCode, FaCogs, FaDatabase, FaDesktop, FaEnvelope, FaLinux, FaServer, FaDocker, FaReact, FaGitAlt, FaShieldAlt, FaNetworkWired, FaWindows } from 'react-icons/fa';
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";

type Skill = {
  id: number;
  icon: JSX.Element;
  name: string;
  technologies: string[];
};

const skills: Skill[] = [
  {
    id: 1,
    icon: <FaLinux />,
    name: "Linux Server Management",
    technologies: [
      "Ubuntu",
      "CentOS",
      "AlmaLinux",
      "Red Hat",
      "Bash/Shell Scripting",
      "SSH",
      "IPTables",
      "Firewalld"
    ],
  },
  {
    id: 2,
    icon: <FaChartLine />,
    name: "Server Monitoring & Performance Tuning",
    technologies: ["Syslog", "Journalctl"],
  },
  {
    id: 3,
    icon: <FaCloud />,
    name: "Virtualization Management",
    technologies: ["KVM", "Xen", "OpenVZ", "LXC"],
  },
  {
    id: 4,
    icon: <FaCogs />,
    name: "Webuzo Management",
    technologies: ["Softaculous", "Application Deployment"],
  },
  {
    id: 5,
    icon: <FaCloud />,
    name: "AWS & Cloud Management",
    technologies: ["EC2", "S3", "AWS Management Console"],
  },
  {
    id: 6,
    icon: <FaDatabase />,
    name: "Database Management",
    technologies: ["MySQL", "MariaDB", "Performance Tuning"],
  },
  {
    id: 7,
    icon: <FaServer />,
    name: "Web Server Management",
    technologies: ["Apache", "Nginx", "OpenLiteSpeed"],
  },
  {
    id: 8,
    icon: <FaEnvelope />,
    name: "Email Services Management",
    technologies: ["Exim", "Postfix", "Dovecot", "Courier"],
  },
  {
    id: 9,
    icon: <FaDesktop />,
    name: "Control Panels Management",
    technologies: ["cPanel", "Plesk", "Webuzo"],
  },
  {
    id: 10,
    icon: <FaCode />,
    name: "Programming & Scripting",
    technologies: ["PHP", "Python", "Bash Scripting"],
  },
  {
    id: 11,
    icon: <FaDocker />,
    name: "Containerization & Management",
    technologies: ["Docker", "Docker Compose", "Docker Swarm", "Portainer"],
  },
  {
    id: 12,
    icon: <FaCode />,
    name: "Python Frameworks & API Development",
    technologies: [
      "Python",
      "Django Framework",
      "Django REST Framework",
      "FastAPI",
      "Flask",
      "RESTful API",
      "API Development",
      "API Testing",
      "API Documentation",
      "API Authentication",
      "API Authorization",
      "API Versioning",
      "API Error Handling",
      "API Rate Limiting",
      "API Logging",
      "API Monitoring"
    ],
  },
  {
    id: 13,
    icon: <FaReact />,
    name: "Frontend Development",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS"
    ],
  },
  {
    id: 14,
    icon: <FaDatabase />,
    name: "NoSQL Database Management",
    technologies: ["DynamoDB", "NoSQL"],
  },
  {
    id: 15,
    icon: <FaCogs />,
    name: "Virtualizor Management",
    technologies: ["Virtualizor", "VM Lifecycle Management", "VM Creation", "VM Configuration", "VM Monitoring"],
  },
  {
    id: 16,
    icon: <FaNetworkWired />,
    name: "DNS & Network Management",
    technologies: ["DNS Management", "BIND", "Network Configuration"],
  },
  {
    id: 17,
    icon: <FaGitAlt />,
    name: "Version Control & CI/CD",
    technologies: ["Git", "GitHub", "GitLab CI/CD", "DevOps", "CI/CD Pipelines"],
  },
  {
    id: 18,
    icon: <FaWindows />,
    name: "Windows Administration",
    technologies: [
      "Windows Administration",
      "Active Directory",
      "Remote Desktop Support",
      "Windows Patching",
      "Office 365",
      "Office 2019"
    ],
  },
  {
    id: 19,
    icon: <FaCloud />,
    name: "Enterprise Virtualization",
    technologies: ["Accops", "Citrix", "Desktop Virtualization"],
  },
  {
    id: 20,
    icon: <FaCode />,
    name: "Microsoft Office 365",
    technologies: ["Office 365", "Office 2019", "Office 2021"],
  },
  {
    id: 21,
    icon: <FaShieldAlt />,
    name: "Security & Compliance",
    technologies: [
      "SSL/TLS Encryption",
      "Data Loss Prevention (DLP)",
      "Firewall Management",
      "System Security"
    ],
  },
];

const Skills = () => {
  const [expandedSkill, setExpandedSkill] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedSkill(expandedSkill === id ? null : id);
  };

  return (
    <div id={Section.Skills} className="py-6">
      {getSectionHeading(Section.Skills)}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-6">
        {skills.map((skill) => (
          <div
            key={skill.id}
            onClick={() => toggleExpand(skill.id)}
            className={`relative px-3 py-3 border border-gray-100 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden group ${expandedSkill === skill.id ? 'ring-2 ring-orange-400 hover:border-orange-300 dark:hover:border-orange-500' : 'hover:border-orange-300 dark:hover:border-orange-500'}`}
          >
            <div className="flex items-center gap-3">
              <div className="text-orange-500 text-lg">
                {skill.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm truncate text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">{skill.name}</p>
                
                {expandedSkill === skill.id ? (
                  <div className="mt-2 text-xs text-gray-600 dark:text-gray-300">
                    {skill.technologies.map((tech, i) => (
                      <span key={i} className="inline-block px-2 py-1 mr-1 mb-1 bg-gray-100 dark:bg-gray-700 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {skill.technologies.slice(0, 2).join(", ")}
                    {skill.technologies.length > 2 && "..."}
                  </p>
                )}
              </div>
            </div>
            
            {/* Subtle indicator for expandable content */}
            <div className={`absolute bottom-1 right-1 w-2 h-2 rounded-full transition-all duration-300 ${expandedSkill === skill.id ? 'bg-orange-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;