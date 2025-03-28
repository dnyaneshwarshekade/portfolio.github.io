import { useState, useEffect } from "react";
import Typewriter from "typewriter-effect";
import clsx from "clsx";
import { 
  FaUbuntu, 
  FaFilePdf, 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaCode 
} from "react-icons/fa";
import { FiX, FiDownload, FiExternalLink } from "react-icons/fi";

type IngredientsProps = {
  onResumeClick?: () => void;
};

const Ingredients: React.FC<IngredientsProps> = ({ onResumeClick }) => {
  const [loading, setLoading] = useState(false);
  const [loadCompleted, setLoadCompleted] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showIngredientsModal, setShowIngredientsModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "skills">("preview");

  const socialLinks = [
    { 
      icon: FaGithub, 
      href: "https://github.com/dnyaneshwarshekade", 
      label: "GitHub" 
    },
    { 
      icon: FaEnvelope, 
      href: "mailto:shekadednyaneshwar@outlook.com", 
      label: "Email" 
    }
  ];

  const handleLoadClick = () => {
    if (loadCompleted) {
      window.open("https://dnyaneshwarshekade.github.io/portfolio", "_blank");
    } else if (!loading) {
      handleMouseEnter();
    }
  };
  
  const handleIngredientsAction = () => {
    setShowIngredientsModal(true);
    setActiveTab("preview");
  };

  const handleMouseEnter = () => {
    if (!loadCompleted && !loading) {
      setLoading(true);
      setTimeout(() => {
        setLoadCompleted(true);
      }, 4000);
    }
  };

  const toggleTheme = () => {
    setTheme((prevTheme) => prevTheme === "dark" ? "light" : "dark");
    document.documentElement.classList.toggle('dark');
  };
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showIngredientsModal) {
        setShowIngredientsModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIngredientsModal]);

  useEffect(() => {
    if (showIngredientsModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showIngredientsModal]);

  const expertiseSkills = [
    {
      category: "Cloud Computing",
      skills: ["AWS", "GCP", "Azure", "Terraform", "CloudFormation"]
    },
    {
      category: "DevOps",
      skills: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "CI/CD"]
    },
    {
      category: "Security",
      skills: ["Linux Hardening", "Network Security", "Compliance", "Penetration Testing"]
    },
    {
      category: "Programming",
      skills: ["Python", "TypeScript", "Bash", "Shell Scripting"]
    }
  ];

  const handleDownloadResume = () => {
    const fileName = `Dnyaneshwar_Shekade_Resume_${new Date().toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(/,/g, '').replace(/:/g, '').replace(/ /g, '')}.pdf`;

    const link = document.createElement('a');
    link.href = "/Dnyaneshwar's-Resume.pdf";
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className={`flex flex-col md:flex-row w-full max-w-4xl mx-auto text-white font-mono gap-6 md:gap-8 ${theme === 'dark' ? 'dark' : ''}`} 
      data-theme={theme}
    >
      {/* Left Side - Terminal UI */}
      <div className="w-full md:w-1/2 bg-[var(--terminal-bg)] p-6 rounded-lg border border-gray-700 shadow-2xl">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-4">
          {/* Clickable Circles to Toggle Theme */}
          {["red", "yellow", "green"].map((color) => (
            <div
              key={color}
              className={`w-3 h-3 bg-${color}-400 rounded-full cursor-pointer transition-all duration-300 hover:scale-105`}
              onClick={toggleTheme}
            />
          ))}
          <div className="text-sm text-[var(--terminal-text)] ml-2">bash</div>
        </div>

        {/* Terminal Content */}
        <code className="block text-sm leading-loose">
          <Typewriter
            options={{ delay: 20, cursor: "▋" }}
            onInit={(typewriter) => {
              typewriter
                .pauseFor(1000)
                .typeString("<span class='text-[var(--terminal-green)]'>dnyaneshwar@linux:</span>")
                .typeString("<span class='text-[var(--terminal-blue)]'>~$</span> cat /etc/dnyaneshwar-release<br>")
                .pauseFor(250)
                .typeString("<span class='text-[var(--terminal-gray)]'>🚀 Cloud & DevOps Engineer</span><br>")
                .typeString("<span class='text-[var(--terminal-red)]'>Linux | Security | Infrastructure as Code</span><br>")
                .start();
            }}
          />
        </code>

        {/* Social Links */}
        <div className="flex justify-start gap-4 mt-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a 
              key={label}
              href={href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--terminal-text)] hover:text-[var(--terminal-blue)] transition-colors"
              aria-label={label}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        {/* Button Container */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          {/* Loading Button */}
          {/* <div className="flex flex-1">
            <div className="relative cursor-pointer transition-all duration-300 w-full">
              <div
                className={clsx(
                  "relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1 w-full",
                  loadCompleted
                    ? "bg-[var(--terminal-green)] text-white"
                    : loading
                    ? "bg-[var(--terminal-yellow)] text-black"
                    : "bg-[var(--terminal-bg)] text-[var(--terminal-text)] border border-[var(--terminal-text)]"
                )}
                onClick={handleLoadClick}
                onMouseEnter={handleMouseEnter}
              >
                <FaUbuntu size={16} />
                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">
                  {loadCompleted
                    ? "View Portfolio"
                    : loading
                    ? "Loading Portfolio..."
                    : "Load Portfolio"}
                </span>
              </div>
              <div 
                className={clsx(
                  "w-full h-full rounded-sm absolute top-1 left-1 border-2",
                  loadCompleted
                    ? "border-[var(--terminal-green)]"
                    : loading
                    ? "border-[var(--terminal-yellow)]"
                    : "border-[var(--terminal-gray)]"
                )} 
              />
            </div>
          </div> */}
          
          {/* Resume Button */}
          <div className="flex flex-1 mt-4">
            <div className="relative cursor-pointer transition-all duration-300 w-full">
              <div
                className="relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 bg-red-600 text-white top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1 w-full"
                onClick={handleIngredientsAction}
              >
                <FaFilePdf size={16} />
                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">View Resume</span>
              </div>
              <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <img
          src="/images/manCoding.png"
          alt="Server Engineer"
          className="max-w-full h-auto rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
        />
      </div>
      
      {/* Ingredients Modal */}
      {showIngredientsModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 dark:bg-opacity-70 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIngredientsModal(false);
          }}
          aria-modal="true"
          role="dialog"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg w-11/12 md:w-3/4 lg:w-1/2 max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-4">
                <button
                  className={`px-4 py-2 rounded-md transition-colors ${
                    activeTab === "preview" 
                      ? "bg-red-600 text-white" 
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
                  }`}
                  onClick={() => setActiveTab("preview")}
                >
                  Resume Preview
                </button>
                <button
                  className={`px-4 py-2 rounded-md transition-colors ${
                    activeTab === "skills" 
                      ? "bg-red-600 text-white" 
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
                  }`}
                  onClick={() => setActiveTab("skills")}
                >
                  Skills Overview
                </button>
              </div>
              <div className="relative cursor-pointer transition-all duration-300">
                <div
                  className="relative z-10 p-2 rounded-sm flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1"
                  onClick={() => setShowIngredientsModal(false)}
                  aria-label="Close modal"
                >
                  <FiX className="h-5 w-5" />
                </div>
                <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-gray-300 dark:border-gray-600" />
              </div>
            </div>
            
            <div className="flex-grow overflow-hidden">
              {activeTab === "preview" ? (
                <iframe
                  src="/Dnyaneshwar's-Resume.pdf"
                  width="100%"
                  height="100%"
                  className="min-h-[400px] border-0 rounded"
                  title="Resume"
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {expertiseSkills.map((category, index) => (
                    <div 
                      key={index} 
                      className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4"
                    >
                      <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">
                        {category.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span 
                            key={skill} 
                            className="bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-100 px-2 py-1 rounded-full text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="mt-4 flex justify-between items-center">
              <div className="relative cursor-pointer transition-all duration-300">
                <div
                  className="relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 bg-red-600 text-white top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1"
                  onClick={handleDownloadResume}
                >
                  <FiDownload size={16} />
                  <span className="font-bold text-xs sm:text-sm whitespace-nowrap">Download Resume</span>
                </div>
                <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-red-600" />
              </div>
              
              <div className="relative cursor-pointer transition-all duration-300">
                <a
                  href="/Dnyaneshwar's-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1"
                >
                  <FiExternalLink size={16} />
                  <span className="font-bold text-xs sm:text-sm whitespace-nowrap">Open in New Tab</span>
                </a>
                <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-gray-300 dark:border-gray-600" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ingredients;