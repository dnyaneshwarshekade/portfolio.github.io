import { useState } from "react"; // Built-in modules
import { Settings, Network, FileText } from "lucide-react"; // Third-party libraries

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator"; // Internal components

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState(null);

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={24} />, component: <NetworkConfigGenerator /> },
    { id: "settings", name: "Virtualizor Installation Commands", icon: <Settings size={24} />, component: <VirtualizorCommandGenerator /> },
    { id: "logs", name: "View Logs", icon: <FileText size={24} />, component: <p className="text-gray-400">Logs will be displayed here.</p> }
  ];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl text-blue-400 text-center">Support Dashboard</h1>
      <p className="text-gray-300 text-center mb-6">
        Select a tool to manage your server configurations.
      </p>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-3 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.id}
            onClick={() => setSelectedTool(tool.id)}
            className={`bg-gray-800 transition cursor-pointer p-6 rounded-xl text-center flex flex-col items-center ${
              selectedTool === tool.id ? "bg-gray-700" : "hover:bg-gray-700"
            }`}
          >
            <div className="bg-gray-900 p-4 rounded-full">{tool.icon}</div>
            <span className="text-white mt-2">{tool.name}</span>
            
            {/* Show the component inside the box when selected */}
            {selectedTool === tool.id && (
              <div className="mt-4 w-full">{tool.component}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}