import Ingredients from "components/Header/Ingredients";
import Profiles from "components/Header/Profiles";
import NoSSR from "components/NoSSR";
import useWindowDimensions, { Breakpoints } from "hooks/useWindowDimensions";
import Image from "next/image";
import { useState } from "react";

const Header: React.FC = () => {
  const { width } = useWindowDimensions();
  const isDesktop = width > Breakpoints.md; // Desktop screen check
  const [showResumeModal, setShowResumeModal] = useState(false);

  const handleResumeAction = () => {
    setShowResumeModal(true);
  };

  return (
    <div
      id="header"
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 sm:px-8 text-center"
    >
      {/* Logo */}
      <Image src="/images/logo.png" width={400} height={100} alt="Dnyaneshwar Shekade" priority />

      {/* Hidden text for SEO */}
      <h1 className="sr-only">
        Dnyaneshwar Shekade - Portfolio
        <br />
        Designer, Developer, Photographer, Writer
        <br />
        Mumbai, India & Beed, Maharashtra
      </h1>

      {/* GitHub Profile & Ingredients (Side by Side on Desktop, Stacked on Mobile) */}
      <div className={`w-full flex flex-col ${isDesktop ? "md:flex-row justify-center gap-8" : "items-center"}`}>
        <NoSSR>
        </NoSSR>
        <Ingredients onResumeClick={handleResumeAction} />
      </div>

      {/* Social Profiles */}
      <Profiles />

      {/* Resume Modal */}
      {showResumeModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-neutral-800 rounded-lg p-4 shadow-lg w-11/12 md:w-3/4 lg:w-1/2">
            <h2 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-neutral-100">Resume</h2>
            <iframe
              src="/Dnyaneshwar's-Resume.pdf"
              width="100%"
              height="400px"
              title="Resume"
              className="border border-neutral-300 dark:border-neutral-700"
            />
            <div className="mt-4 flex justify-end">
              <button 
                onClick={() => setShowResumeModal(false)}
                className="relative z-10 px-4 py-2 rounded-sm bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 font-bold transition-all duration-300 hover:top-0.5 hover:left-0.5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;