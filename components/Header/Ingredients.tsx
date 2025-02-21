import { useState } from "react";
import Typewriter from "typewriter-effect";

const Ingredients = () => {
  const [loading, setLoading] = useState(false);
  const [loadCompleted, setLoadCompleted] = useState(false);

  const handleLoadClick = () => {
    if (loadCompleted) {
      window.location.href = "https://dnyaneshwarshekade.github.io/portfolio";
    }
  };

  const handleMouseEnter = () => {
    if (!loadCompleted) {
      setLoading(true);
      setTimeout(() => {
        setLoadCompleted(true);
      }, 4000);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto text-white font-mono text-center">
      <code className="block text-sm leading-loose">
        <Typewriter
          options={{ delay: 20 }}
          onInit={(typewriter) => {
            typewriter
              .pauseFor(1000)
              .typeString("<span class='text-green-400'>dnyaneshwar@linux:</span>")
              .typeString("<span class='text-blue-400'>~$</span> cat /etc/dnyaneshwar-release<br>")
              .pauseFor(250)
              .typeString("<span class='text-gray-300'>🖥️ Expert in:</span><br>")
              .typeString("<span class='text-red-400'>- Cloud Computing (AWS, GCP)</span><br>")
              .typeString("<span class='text-red-400'>- Linux Security & Hardening</span><br>")
              .typeString("<span class='text-red-400'>- DevOps (Docker, Kubernetes)</span><br>")
              .start();
          }}
        />
      </code>



      {/* Loading Button */}
      <div
        className={`mt-4 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border cursor-pointer transition-all duration-500 ease-in-out ${
          loadCompleted ? 'bg-green-500 text-white border-green-700' 
          : loading ? 'bg-yellow-500 text-black border-yellow-700' 
          : 'bg-gray-700 text-gray-300 border-gray-500 hover:bg-gray-600'
        }`}
        onClick={handleLoadClick}
        onMouseEnter={handleMouseEnter}
      >
        {loadCompleted ? "✅ Ubuntu Portfolio Loaded! Click to visit" 
          : loading ? "⏳ Loading Ubuntu... Please wait" 
          : "▶️ Click here to Load Ubuntu Portfolio"}
      </div>
    </div>
  );
};

export default Ingredients;