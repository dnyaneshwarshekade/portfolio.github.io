import { useState, useEffect } from "react";
import Typewriter from "typewriter-effect";
import clsx from "clsx";
import { 
  FaFilePdf, 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope,
  FaInstagram,
  FaTwitter,
  FaDribbble,
  FaDev,
  FaFacebookF,
  FaGithubAlt,
  FaLinkedinIn
} from "react-icons/fa";
import { FiX, FiDownload, FiExternalLink, FiMoon, FiSun, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeProvider';
import Image from "next/image";
import Button from "../Button";

interface HeaderData {
  personalInfo: {
    name: string;
    title: string;
    subtitle: string;
    location: string;
    description: string;
    logo: string;
    icon: string;
  };
  terminal: {
    delay: number;
    cursor: string;
    content: Array<{
      type: string;
      duration?: number;
      value?: string;
    }>;
  };
  resume: {
    fileName: string;
    path: string;
    lastUpdated: string;
  };
  socialLinks: Array<{
    icon: string;
    href: string;
    label: string;
    color: string;
  }>;
  profiles: Array<{
    title: string;
    icon: string;
    link: string;
    className: string;
  }>;
  projects: Array<{
    id: number;
    name: string;
    description: string;
    iframeUrl: string;
    githubUrl?: string;
    liveUrl?: string;
  }>;
}

const iconMap: Record<string, any> = {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaInstagram,
  FaTwitter,
  FaDribbble,
  FaDev,
  FaFacebookF,
  FaGithubAlt,
  FaLinkedinIn,
};

const ModernHeader: React.FC = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [headerData, setHeaderData] = useState<HeaderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        const response = await fetch('/api/header');
        if (response.ok) {
          const data = await response.json();
          setHeaderData(data);
        }
      } catch (error) {
        console.error('Failed to fetch header data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeaderData();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showResumeModal) {
        setShowResumeModal(false);
      }
      if (e.key === 'ArrowLeft' && !showResumeModal && headerData?.projects.length) {
        setCurrentProjectIndex((prev) => (prev - 1 + headerData.projects.length) % headerData.projects.length);
      }
      if (e.key === 'ArrowRight' && !showResumeModal && headerData?.projects.length) {
        setCurrentProjectIndex((prev) => (prev + 1) % headerData.projects.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showResumeModal, headerData]);

  useEffect(() => {
    if (showResumeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showResumeModal]);

  const handleDownloadResume = () => {
    if (!headerData) return;
    const fileName = `Dnyaneshwar_Shekade_Resume_${new Date().toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(/,/g, '').replace(/:/g, '').replace(/ /g, '')}.pdf`;

    const link = document.createElement('a');
    link.href = headerData.resume.path;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNextProject = () => {
    if (!headerData) return;
    setCurrentProjectIndex((prev) => (prev + 1) % headerData.projects.length);
  };

  const handlePrevProject = () => {
    if (!headerData) return;
    setCurrentProjectIndex((prev) => (prev - 1 + headerData.projects.length) % headerData.projects.length);
  };

  const goToProject = (index: number) => {
    setCurrentProjectIndex(index);
  };

  if (loading || !headerData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const currentProject = headerData.projects[currentProjectIndex];

  return (
    <div
      id="header"
      className="min-h-screen flex flex-col items-center justify-center gap-8 px-6 sm:px-8 text-center relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Logo with Modern Animation */}
      <div className="relative z-10 transform transition-all duration-500 hover:scale-105">
        <Image 
          src={headerData.personalInfo.logo} 
          width={400} 
          height={100} 
          alt={headerData.personalInfo.name} 
          priority 
          className="drop-shadow-2xl"
        />
      </div>

      {/* Hidden text for SEO */}
      <h1 className="sr-only">
        {headerData.personalInfo.name} - Portfolio
        <br />
        {headerData.personalInfo.description}
        <br />
        {headerData.personalInfo.location}
      </h1>

      {/* Main Content Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Left Side - Modern Terminal UI */}
        <div className="w-full bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-8 rounded-3xl border-2 border-gray-200 dark:border-gray-700 shadow-2xl transition-all duration-300 hover:shadow-3xl hover:border-orange-300 dark:hover:border-orange-700">
          {/* Terminal Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                {["bg-red-400", "bg-yellow-400", "bg-green-400"].map((color, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 ${color} rounded-full shadow-sm`}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 ml-2 font-mono font-semibold">
                terminal
              </div>
            </div>
            
            <div className="relative cursor-pointer transition-all duration-300" onClick={toggleTheme}>
              <div className="relative rounded-full p-2 flex items-center justify-center bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1">
                {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
              </div>
              <div className="w-full h-full rounded-full absolute top-0.5 left-0.5 border-2 border-neutral-300 dark:border-neutral-600" />
            </div>
          </div>

          {/* Terminal Content */}
          <div className="bg-gray-900 dark:bg-black rounded-2xl p-6 mb-6 shadow-inner border-2 border-gray-800 dark:border-gray-900 font-mono text-sm min-h-[200px]">
            <Typewriter
              options={{ delay: headerData.terminal.delay, cursor: headerData.terminal.cursor }}
              onInit={(typewriter) => {
                headerData.terminal.content.forEach(item => {
                  if (item.type === 'pause' && item.duration !== undefined) {
                    typewriter.pauseFor(item.duration);
                  } else if (item.type === 'string' && item.value) {
                    typewriter.typeString(item.value);
                  }
                });
                typewriter.start();
              }}
            />
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-6 flex-wrap">
            {headerData.socialLinks.map(({ icon, href, label, color }) => {
              const IconComponent = iconMap[icon];
              if (!IconComponent) return null;
              
              return (
                <a 
                  key={label}
                  href={href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-700 dark:text-gray-300 hover:scale-110 transition-all duration-300 transform hover:rotate-6"
                  aria-label={label}
                  style={{ color: isDarkMode ? "currentColor" : color }}
                >
                  <IconComponent size={28} />
                </a>
              );
            })}
          </div>

          {/* Resume Button */}
          <Button
            icon={FaFilePdf}
            onClick={() => setShowResumeModal(true)}
            className="w-full"
          >
            View Resume
          </Button>
        </div>

        {/* Right Side - Projects Carousel */}
        <div className="w-full flex items-center justify-center">
          <div className="relative w-full max-w-2xl">
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-400 dark:bg-blue-600 rounded-lg opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red-400 dark:bg-red-600 rounded-lg opacity-20 animate-pulse delay-500"></div>
            
            {/* Projects Carousel Container */}
            <div className="relative z-10 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border-4 border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-3xl">
              {currentProject ? (
                <>
                  {/* Project Header */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 p-6 border-b-2 border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                          {currentProject.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {currentProject.description}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        {currentProject.githubUrl && (
                          <a
                            href={currentProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-gray-200 dark:bg-gray-600 rounded-full hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors transform hover:scale-110"
                            aria-label="View on GitHub"
                          >
                            <FaGithub size={18} className="text-gray-700 dark:text-gray-200" />
                          </a>
                        )}
                        {currentProject.liveUrl && (
                          <a
                            href={currentProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-gray-200 dark:bg-gray-600 rounded-full hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors transform hover:scale-110"
                            aria-label="View Live"
                          >
                            <FiExternalLink size={18} className="text-gray-700 dark:text-gray-200" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Iframe Container */}
                  <div className="relative bg-gray-100 dark:bg-gray-900" style={{ paddingBottom: '56.25%', height: 0 }}>
                    <div className="absolute inset-0 transition-opacity duration-300">
                      <iframe
                        key={currentProjectIndex}
                        src={currentProject.iframeUrl.startsWith('http') ? currentProject.iframeUrl : `https://${currentProject.iframeUrl}`}
                        className="w-full h-full border-0"
                        title={currentProject.name}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Navigation Controls */}
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 border-t-2 border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between mb-3">
                      <button
                        onClick={handlePrevProject}
                        className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 rounded-sm hover:opacity-80 transition-opacity font-medium transform hover:scale-105"
                        aria-label="Previous project"
                      >
                        <FiChevronLeft size={18} />
                        <span>Previous</span>
                      </button>

                      {/* Dots Indicator */}
                      <div className="flex gap-2">
                        {headerData.projects.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => goToProject(index)}
                            className={`h-2.5 rounded-full transition-all ${
                              index === currentProjectIndex
                                ? 'bg-neutral-900 dark:bg-neutral-50 w-8'
                                : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 w-2.5'
                            }`}
                            aria-label={`Go to project ${index + 1}`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={handleNextProject}
                        className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 rounded-sm hover:opacity-80 transition-opacity font-medium transform hover:scale-105"
                        aria-label="Next project"
                      >
                        <span>Next</span>
                        <FiChevronRight size={18} />
                      </button>
                    </div>

                    {/* Project Counter */}
                    <div className="text-center text-sm text-gray-500 dark:text-gray-400 font-medium">
                      {currentProjectIndex + 1} / {headerData.projects.length}
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  <p>No projects available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Social Profiles Section */}
      <div className="mt-8 w-full max-w-4xl mx-auto relative z-10">
        <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 dark:text-gray-200 mb-6">
          Connect with me
        </h2>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {headerData.profiles.map(({ title, link, icon, className }, index) => {
            const IconComponent = iconMap[icon];
            if (!IconComponent) return null;

            return (
              <div 
                key={title} 
                className="relative cursor-pointer transition-all duration-300 transform hover:scale-110" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className={clsx(
                    "relative z-10 flex items-center space-x-2 px-4 py-2 rounded-sm text-white top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
                    className
                  )}
                >
                  <IconComponent size={20} />
                  <span className="hidden sm:inline-block text-sm font-bold">{title}</span>
                </a>
                <div 
                  className={`w-full h-full rounded-sm absolute top-1 left-1 border-2 ${className.replace('bg-', 'border-')}`} 
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Resume Modal */}
      {showResumeModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowResumeModal(false);
          }}
          aria-modal="true"
          role="dialog"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl w-full md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-hidden flex flex-col animate-fade-scale">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Professional Profile</h2>
              
              <div className="relative cursor-pointer transition-all duration-300" onClick={() => setShowResumeModal(false)}>
                <div className="relative rounded-full p-2 flex items-center justify-center bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1">
                  <FiX className="h-5 w-5" />
                </div>
                <div className="w-full h-full rounded-full absolute top-0.5 left-0.5 border-2 border-neutral-300 dark:border-neutral-600" />
              </div>
            </div>
            
            <div className="flex-grow overflow-hidden">
              <div className="h-full min-h-[400px] flex flex-col">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FaFilePdf className="text-red-500" size={24} />
                    <span className="font-medium text-gray-800 dark:text-white">{headerData.resume.fileName}</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Updated: {headerData.resume.lastUpdated}</span>
                </div>
                
                <iframe
                  src={headerData.resume.path}
                  width="100%"
                  height="100%"
                  className="flex-grow border-0 rounded-lg shadow-inner bg-white dark:bg-gray-900"
                  title="Resume"
                />
              </div>
            </div>
            
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <Button
                icon={FiDownload}
                onClick={handleDownloadResume}
                className="flex-1"
              >
                Download Resume
              </Button>
              
              <Button
                icon={FiExternalLink}
                href={headerData.resume.path}
                target="_blank"
                rel="noopener noreferrer"
                as="a"
                className="flex-1"
              >
                Open in New Tab
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernHeader;

