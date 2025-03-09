"use client";
import { useEffect } from "react";

const TawkTo: React.FC = () => {
  useEffect(() => {
    // Remove the old script if it exists
    const existingScript = document.querySelector('script[src*="embed.tawk.to"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Create and add the new Tawk.to script dynamically
    const script = document.createElement("script");
    script.src = "https://embed.tawk.to/67cde4a4dedf13190bac0182/default";
    script.async = true;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    
    document.body.appendChild(script);

    return () => {
      // Clean up the script when the component is unmounted
      document.body.removeChild(script);
    };
  }, []);

  return null;
};

export default TawkTo;
