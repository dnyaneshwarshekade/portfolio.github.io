import { useState, useEffect } from "react";
import Typewriter from "typewriter-effect";
import clsx from "clsx";
import { 
  FaFilePdf, 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope
} from "react-icons/fa";
import { FiX, FiDownload, FiExternalLink, FiMoon, FiSun } from "react-icons/fi";
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeProvider';

type ButtonProps = {
  icon?: React.ComponentType<{ size?: number }>;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  as?: string;
  download?: string;
  children: React.ReactNode;
};

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  className,
  disabled = false,
  icon: Icon,
  href,
  target,
  rel,
  as,
  download,
}) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
    
    if (!disabled && href) {
      if (target === '_blank') {
        window.open(href, '_blank', rel ? `${rel}` : 'noreferrer');
      } else {
        window.location.href = href;
      }
    }
  };

  const ButtonContent = () => (
    <>
      {Icon && <Icon size={16} />}
      <span className="font-bold">{children}</span>
    </>
  );

  // Render as an anchor tag if 'as' prop is 'a'
  if (as === 'a' && href) {
    return (
      <div className={clsx("flex", className)}>
        <a
          href={href}
          download={download}
          className={clsx("relative cursor-pointer transition-all duration-300", { 
            "cursor-not-allowed opacity-75": disabled 
          })}
          onClick={onClick}
          target={target}
          rel={rel}
        >
          <div
            className={clsx(
              "relative rounded-sm px-8 py-2.5 flex gap-2.5 items-center justify-center bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
              { "hover:top-0 hover:left-0 active:top-0 active:left-0": disabled }
            )}
          >
            <ButtonContent />
          </div>

          <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-neutral-900 dark:border-neutral-50" />
        </a>
      </div>
    );
  }
  
  // Default rendering as a div
  return (
    <div className={clsx("flex", className)}>
      <div
        className={clsx("relative cursor-pointer transition-all duration-300", { 
          "cursor-not-allowed opacity-75": disabled 
        })}
        onClick={handleClick}
      >
        <div
          className={clsx(
            "relative rounded-sm px-8 py-2.5 flex gap-2.5 items-center justify-center bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
            { "hover:top-0 hover:left-0 active:top-0 active:left-0": disabled }
          )}
        >
          <ButtonContent />
        </div>

        <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-neutral-900 dark:border-neutral-50" />
      </div>
    </div>
  );
};

type IngredientsProps = {
  onResumeClick?: () => void;
};

const Ingredients: React.FC<IngredientsProps> = ({ onResumeClick }) => {
  // Replace the local theme state with ThemeContext
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [showIngredientsModal, setShowIngredientsModal] = useState(false);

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
  
  const handleIngredientsAction = () => {
    setShowIngredientsModal(true);
  };

  // Remove this local toggleTheme function since we're using the one from context
  // const toggleTheme = () => {
  //   setTheme((prevTheme) => prevTheme === "dark" ? "light" : "dark");
  //   document.documentElement.classList.toggle('dark');
  // };
  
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

  const handleDownloadResume = () => {
    const fileName = `Dnyaneshwar_Shekade_Resume_${new Date().toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(/,/g, '').replace(/:/g, '').replace(/ /g, '')}.pdf`;

    const link = document.createElement('a');
    link.href = "/Dnyaneshwar&apos;s-Resume.pdf";
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className={`flex flex-col md:flex-row w-full max-w-6xl mx-auto text-gray-800 dark:text-white font-sans gap-8 ${isDarkMode ? 'dark' : ''}`} 
      data-theme={isDarkMode ? 'dark' : 'light'}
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
          
          {/* Theme Toggle Button */}
          <div className="relative cursor-pointer transition-all duration-300" onClick={toggleTheme}>
            <div className="relative rounded-full p-2 flex items-center justify-center bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1">
              {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </div>
            <div className="w-full h-full rounded-full absolute top-0.5 left-0.5 border-2 border-neutral-300 dark:border-neutral-600" />
          </div>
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
              style={{ color: isDarkMode ? "currentColor" : color }}
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        {/* Resume Button */}
        <Button
          icon={FaFilePdf}
          onClick={handleIngredientsAction}
          className="w-full"
        >
          View Resume
        </Button>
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
      
      {/* Resume Modal */}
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
              
              {/* Close button with styled UI */}
              <div className="relative cursor-pointer transition-all duration-300" onClick={() => setShowIngredientsModal(false)}>
                <div className="relative rounded-full p-2 flex items-center justify-center bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1">
                  <FiX className="h-5 w-5" />
                </div>
                <div className="w-full h-full rounded-full absolute top-0.5 left-0.5 border-2 border-neutral-300 dark:border-neutral-600" />
              </div>
            </div>
            
            <div className="flex-grow overflow-hidden">
              <div className="h-full min-h-[400px] flex flex-col">
                {/* File information section */}
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FaFilePdf className="text-red-500" size={24} />
                    <span className="font-medium text-gray-800 dark:text-white">Dnyaneshwar&apos;s Resume.pdf</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Updated: April 2025</span>
                </div>
                
                <iframe
                  src="/Dnyaneshwar&apos;s-Resume.pdf"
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
                href="/Dnyaneshwar&apos;s-Resume.pdf"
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

export default Ingredients;