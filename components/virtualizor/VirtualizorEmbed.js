import React from "react";

const VirtualizorEmbed = () => {
  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100">
      <iframe
        src="https://linux-support-manager.vercel.app/"
        className="w-full h-full border-none"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VirtualizorEmbed;