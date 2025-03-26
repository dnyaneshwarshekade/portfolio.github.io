import Button from "components/Button";
import links from "data/links";
import { useState, useEffect } from "react";
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";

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

          <div>
            <Button onClick={handleResumeAction}>View and Download Resume</Button>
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
              <button 
                onClick={() => setShowResumeModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
                aria-label="Close modal"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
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
              <Button 
                as="a"
                href="/Dnyaneshwar's-Resume.pdf" 
                download="Dnyaneshwar_Shekade_Resume.pdf"
                className="flex items-center"
              >
                {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8" />
                </svg> */}
                Download Resume
              </Button>
              <Button onClick={() => setShowResumeModal(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resume;
