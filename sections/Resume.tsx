import Button from "components/Button";
import links from "data/links";
import { useState, useEffect } from "react";
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";
import { FaFilePdf } from "react-icons/fa";
import { FiX } from "react-icons/fi";

const Resume = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);

  const handleResumeAction = () => {
    setShowResumeModal(true);
  };

  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showResumeModal) {
        setShowResumeModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showResumeModal]);

  // Prevent scrolling when modal is open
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

  return (
    <div id={Section.Resume}>
      {getSectionHeading(Section.Resume)}

      <div className="flex flex-col md:flex-row items-center gap-12">
        <div 
          className="w-full flex-1 cursor-pointer transform transition-transform duration-300 hover:scale-105" 
          onClick={handleResumeAction}
        >
          <img
            src="/images/resume/cover.jpg"
            alt="Dnyaneshwar's Resume on Print"
            height={300}
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>

        <div className="flex flex-col items-start gap-8 flex-[2]">
          <div className="max-w-full prose prose-lg md:prose-2xl prose-neutral dark:prose-invert">
            <h4>
              To those HRs out there who need a more organized and minimal version of my information, you can download the
              trusted PDF version here:
            </h4>
          </div>

          <div className="flex flex-1">
            <div className="relative cursor-pointer transition-all duration-300 w-full">
              <div
                className="relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 bg-red-600 text-white top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1 w-full"
                onClick={handleResumeAction}
              >
                <FaFilePdf size={16} />
                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">View and Download Resume</span>
              </div>
              <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-red-600" />
            </div>
          </div>
        </div>
      </div>

      {showResumeModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 dark:bg-opacity-70 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowResumeModal(false);
          }}
          aria-modal="true"
          role="dialog"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg w-11/12 md:w-3/4 lg:w-1/2 max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold dark:text-white">Resume</h2>
              <div className="relative cursor-pointer transition-all duration-300">
                <div
                  className="relative z-10 p-2 rounded-sm flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1"
                  onClick={() => setShowResumeModal(false)}
                  aria-label="Close modal"
                >
                  <FiX className="h-5 w-5" />
                </div>
                <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-gray-300 dark:border-gray-600" />
              </div>
            </div>
            <div className="flex-grow overflow-hidden">
              <iframe
                src="/Dnyaneshwar's-Resume.pdf"
                width="100%"
                height="100%"
                className="min-h-[400px] border-0 rounded"
                title="Resume"
              />
            </div>
            <div className="mt-4 flex justify-between items-center">
              <div className="relative cursor-pointer transition-all duration-300">
                <a
                  href="/Dnyaneshwar's-Resume.pdf" 
                  download={`Dnyaneshwar_Sheakde_${new Date().toLocaleDateString('en-US', {
                    day: '2-digit',
                    month: 'short',
                    // year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                  }).replace(/,/g, '').replace(/:/g, '').replace(/ /g, '')}.pdf`}
                  className="relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 bg-red-600 text-white top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1"
                >
                  <FaFilePdf size={16} />
                  <span className="font-bold text-xs sm:text-sm whitespace-nowrap">Download Resume</span>
                </a>
                <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-red-600" />
              </div>
              
              <div className="relative cursor-pointer transition-all duration-300">
                <div
                  className="relative z-10 px-4 py-2 rounded-sm flex items-center justify-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1"
                  onClick={() => setShowResumeModal(false)}
                >
                  <FiX size={16} />
                  <span className="font-bold text-xs sm:text-sm whitespace-nowrap">Close</span>
                </div>
                <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-gray-300 dark:border-gray-600" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resume;
