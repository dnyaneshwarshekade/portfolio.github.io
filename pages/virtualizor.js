import { useState } from "react";
import { Settings, Network, FileText } from "lucide-react";
import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState(null);

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={24} /> },
    { id: "settings", name: "virtualizor installtion commands", icon: <Settings size={24} /> },
    { id: "logs", name: "View Logs", icon: <FileText size={24} /> }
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
            className="bg-gray-800 hover:bg-gray-700 transition cursor-pointer p-6 rounded-xl text-center flex flex-col items-center"
          >
            <div className="bg-gray-900 p-4 rounded-full">{tool.icon}</div>
            <span className="text-white mt-2">{tool.name}</span>
          </div>
        ))}
      </div>

      {/* Selected Tool Content */}
      <div className="mt-8">
        {selectedTool === "network" && <NetworkConfigGenerator />}
      </div>
    </div>
  );
}