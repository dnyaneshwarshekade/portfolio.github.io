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
import { FiX, FiDownload, FiExternalLink, FiMoon, FiSun } from "react-icons/fi";

type IngredientsProps = {
  onResumeClick?: () => void;
};

const Ingredients: React.FC<IngredientsProps> = ({ onResumeClick }) => {
  const [loading, setLoading] = useState(false);
  const [loadCompleted, setLoadCompleted] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showIngredientsModal, setShowIngredientsModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "skills" | "experience">("preview");

  const socialLinks = [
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
      icon: "☁️",
      skills: ["AWS", "GCP", "Azure", "Terraform", "CloudFormation"]
    },
    {
      category: "DevOps",
      icon: "🔄",
      skills: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "CI/CD"]
    },
    {
      category: "Security",
      icon: "🔒",
      skills: ["Linux Hardening", "Network Security", "Compliance", "Penetration Testing"]
    },
    {
      category: "Programming",
      icon: "💻",
      skills: ["Python", "TypeScript", "Bash", "Shell Scripting"]
    }
  ];

  const experiences = [
    {
      title: "Senior DevOps Engineer",
      company: "Tech Solutions Inc.",
      period: "2022 - Present",
      description: "Leading cloud architecture design and implementation for enterprise clients."
    },
    {
      title: "Cloud Engineer",
      company: "InfraCloud Technologies",
      period: "2020 - 2022",
      description: "Implemented CI/CD pipelines and managed multi-cloud environments."
    },
    {
      title: "Systems Administrator",
      company: "Data Systems Ltd.",
      period: "2018 - 2020",
      description: "Maintained Linux servers and automated deployment processes."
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
      className={`flex flex-col md:flex-row w-full max-w-6xl mx-auto text-gray-800 dark:text-white font-sans gap-8 ${theme === 'dark' ? 'dark' : ''}`} 
      data-theme={theme}
    >
      {/* Left Side - Modern Terminal UI */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl transition-all duration-300">
        {/* Terminal Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            {/* Terminal Circles */}
            <div className="flex gap-2">
              {["bg-red-400", "bg-yellow-400", "bg-green-400"].map((color, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 ${color} rounded-full`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 ml-3 font-mono">terminal</div>
          </div>
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>

        {/* Terminal Content */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 mb-6 shadow-inner border border-gray-200 dark:border-gray-700 font-mono text-sm">
          <Typewriter
            options={{ delay: 20, cursor: "▋" }}
            onInit={(typewriter) => {
              typewriter
                .pauseFor(1000)
                .typeString("<span class='text-green-500 dark:text-green-400'>dnyaneshwar@linux:</span>")
                .typeString("<span class='text-blue-500 dark:text-blue-400'>~$</span> whoami<br>")
                .pauseFor(250)
                .typeString("<span class='text-gray-700 dark:text-gray-300 font-semibold'>🚀 Cloud & DevOps Engineer</span><br>")
                .typeString("<span class='text-red-500 dark:text-red-400'>Linux | Security | Infrastructure as Code</span><br><br>")
                .typeString("<span class='text-green-500 dark:text-green-400'>dnyaneshwar@linux:</span>")
                .typeString("<span class='text-blue-500 dark:text-blue-400'>~$</span> ")
                .start();
            }}
          />
        </div>

        {/* Bio Section */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">About Me</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Experienced DevOps engineer passionate about building scalable cloud infrastructure and automating deployments. 
            Specialized in securing Linux environments and implementing infrastructure as code solutions.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-start gap-6 mb-6">
          {socialLinks.map(({ icon: Icon, href, label, color }) => (
            <a 
              key={label}
              href={href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:scale-110 transition-all duration-300"
              aria-label={label}
              style={{ color: theme === "dark" ? "currentColor" : color }}
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        {/* Button Container */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Portfolio Button */}
          <div className="flex flex-1">
            <button 
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow-lg hover:shadow-xl hover:translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              onClick={handleLoadClick}
              onMouseEnter={handleMouseEnter}
            >
              <FaCode size={18} />
              <span>{loadCompleted ? "View Portfolio" : loading ? "Loading..." : "View Portfolio"}</span>
            </button>
          </div>
          
          {/* Resume Button */}
          <div className="flex flex-1">
            <button
              className="w-full bg-gradient-to-r from-red-500 to-red-600 dark:from-red-600 dark:to-red-700 text-white font-medium py-3 px-6 rounded-lg shadow-lg hover:shadow-xl hover:translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              onClick={handleIngredientsAction}
            >
              <FaFilePdf size={18} />
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Image with Modern Frame */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <div className="relative w-full max-w-md">
          {/* Decorative elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-400 dark:bg-blue-600 rounded-lg opacity-20"></div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red-400 dark:bg-red-600 rounded-lg opacity-20"></div>
          
          {/* Image container */}
          <div className="relative z-10 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-2xl overflow-hidden border-4 border-gray-100 dark:border-gray-700">
            <img
              src="/images/manCoding.png"
              alt="Cloud Engineer Working"
              className="w-full h-auto rounded-lg transition-all duration-500 hover:scale-105"
            />
            
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <p className="font-medium text-sm">Transforming infrastructure into code</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Resume Modal - Redesigned */}
      {showIngredientsModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIngredientsModal(false);
          }}
          aria-modal="true"
          role="dialog"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl w-full md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-hidden flex flex-col animate-fade-scale">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Professional Profile</h2>
              
              <button
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                onClick={() => setShowIngredientsModal(false)}
                aria-label="Close modal"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            
            {/* Tabs */}
            <div className="flex overflow-x-auto gap-2 mb-6 pb-1">
              {["preview", "skills", "experience"].map((tab) => (
                <button
                  key={tab}
                  className={clsx(
                    "px-5 py-2.5 rounded-full font-medium transition-all duration-300",
                    activeTab === tab 
                      ? "bg-red-500 text-white shadow-md" 
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
                  )}
                  onClick={() => setActiveTab(tab as typeof activeTab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="flex-grow overflow-hidden">
              {activeTab === "preview" && (
                <div className="h-full min-h-[400px] flex flex-col">
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FaFilePdf className="text-red-500" size={24} />
                      <span className="font-medium text-gray-800 dark:text-white">Dnyaneshwar's Resume.pdf</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Updated: April 2025</span>
                  </div>
                  
                  <iframe
                    src="/Dnyaneshwar's-Resume.pdf"
                    width="100%"
                    height="100%"
                    className="flex-grow border-0 rounded-lg shadow-inner bg-white dark:bg-gray-900"
                    title="Resume"
                  />
                </div>
              )}
              
              {activeTab === "skills" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-auto max-h-[60vh] pr-2">
                  {expertiseSkills.map((category, index) => (
                    <div 
                      key={index} 
                      className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100 dark:border-gray-600"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xl">{category.icon}</span>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                          {category.category}
                        </h3>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span 
                            key={skill} 
                            className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 text-red-700 dark:text-red-300 px-3 py-1.5 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {activeTab === "experience" && (
                <div className="space-y-6 overflow-auto max-h-[60vh] pr-2">
                  {experiences.map((exp, index) => (
                    <div 
                      key={index}
                      className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:bg-red-500 before:rounded-full before:z-10 after:content-[''] after:absolute after:left-1.5 after:top-5 after:w-0.5 after:h-full after:bg-gray-200 dark:after:bg-gray-600"
                    >
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{exp.title}</h3>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-red-600 dark:text-red-400">{exp.company}</span>
                        <span className="text-gray-500 dark:text-gray-400">{exp.period}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <button
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                onClick={handleDownloadResume}
              >
                <FiDownload size={18} />
                <span>Download Resume</span>
              </button>
              
              <a
                href="/Dnyaneshwar's-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FiExternalLink size={18} />
                <span>Open in New Tab</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ingredients;