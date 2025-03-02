import { useState } from "react"; // Built-in modules
import { Settings, Network, FileText } from "lucide-react"; // Third-party libraries

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator"; // Internal components
import TicketReplyStore  from "../components/virtualizor/TicketReplyStore";
import IPLookup from "../components/virtualizor/IpLookup";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("network");

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={20} />, component: <NetworkConfigGenerator /> },
    { id: "settings", name: "Virtualizor Installtion Commands Generator", icon: <Settings size={20} />, component: <VirtualizorCommandGenerator /> },
    { id: "Replies", name: "common Ticket Replies", icon: <FileText size={20} />, component: <TicketReplyStore /> },
    { id: "iplookup", name: "IP Lookup", icon: <Network size={20} />, component: <IPLookup /> },
    
  ];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl text-blue-400 text-center">Support Dashboard</h1>
      <p className="text-gray-300 text-center mb-8">
        Select a tool to manage your server configurations.
      </p>

      {/* Tool Selection Sidebar */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg text-white font-semibold mb-4">Tools</h2>
          <ul className="space-y-2">
            {tools.map((tool) => (
              <li
                key={tool.id}
                onClick={() => setSelectedTool(tool.id)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
                  selectedTool === tool.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                {tool.icon}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl text-white font-semibold mb-6">
            {tools.find((tool) => tool.id === selectedTool)?.name}
          </h2>
          <div className="w-full">
            {tools.find((tool) => tool.id === selectedTool)?.component}
          </div>
        </div>
      </div>
    </div>
  );
}


// dsdfdsfsdsfd/