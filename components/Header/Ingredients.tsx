import { useState } from "react";
import Typewriter from "typewriter-effect";
import clsx from "clsx";

const Ingredients = () => {
  const [loading, setLoading] = useState(false);
  const [loadCompleted, setLoadCompleted] = useState(false);
  const [theme, setTheme] = useState("dark");

  const handleLoadClick = () => {
    if (loadCompleted) {
      window.location.href = "https://dnyaneshwarshekade.github.io/portfolio";
    } else if (!loading) {
      handleMouseEnter();
    }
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
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <div className="flex flex-col md:flex-row w-full max-w-4xl mx-auto text-white font-mono gap-6 md:gap-8" data-theme={theme}>
      {/* Left Side - Terminal UI */}
      <div className="w-full md:w-1/2 bg-[var(--terminal-bg)] p-6 rounded-lg border border-gray-700 shadow-2xl">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-4">
          {/* Clickable Circles to Toggle Theme */}
          <div
            className="w-3 h-3 bg-red-400 rounded-full cursor-pointer transition-all duration-300 hover:scale-105"
            onClick={toggleTheme}
          ></div>
          <div
            className="w-3 h-3 bg-yellow-400 rounded-full cursor-pointer transition-all duration-300 hover:scale-105"
            onClick={toggleTheme}
          ></div>
          <div
            className="w-3 h-3 bg-green-400 rounded-full cursor-pointer transition-all duration-300 hover:scale-105"
            onClick={toggleTheme}
          ></div>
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
                .typeString("<span class='text-[var(--terminal-gray)]'>🖥️ Expert in:</span><br>")
                .typeString("<span class='text-[var(--terminal-red)]'>- Cloud Computing (AWS, GCP)</span><br>")
                .typeString("<span class='text-[var(--terminal-red)]'>- Linux Security & Hardening</span><br>")
                .typeString("<span class='text-[var(--terminal-red)]'>- DevOps (Docker, Kubernetes)</span><br>")
                .start();
            }}
          />
        </code>

        {/* Loading Button - Styled like the Button component */}
        <div className="flex mt-6">
          <div className="relative cursor-pointer transition-all duration-300">
            <div
              className={clsx(
                "relative z-10 px-6 py-2 rounded-sm flex items-center justify-center top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
                loadCompleted
                  ? "bg-[var(--terminal-green)] text-white"
                  : loading
                  ? "bg-[var(--terminal-yellow)] text-black"
                  : "bg-[var(--terminal-bg)] text-[var(--terminal-text)]"
              )}
              onClick={handleLoadClick}
              onMouseEnter={handleMouseEnter}
            >
              <span className="font-bold text-xs sm:text-sm">
                {loadCompleted
                  ? "✅ Ubuntu Portfolio Loaded! Click to visit"
                  : loading
                  ? "⏳ Loading Ubuntu... Please wait"
                  : "▶️ Click here to Load Ubuntu Portfolio"}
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
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        <img
          src="/images/manCoding.png"
          alt="Server Engineer"
          className="max-w-full h-auto rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl"
        />
      </div>
    </div>
  );
};

export default Ingredients;