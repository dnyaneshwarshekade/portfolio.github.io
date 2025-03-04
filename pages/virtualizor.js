import { useState } from "react";
import { Settings, Network, FileText, Database, Terminal, Globe, Server, Search } from "lucide-react";

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator";
import TicketManager from "../components/virtualizor/TicketManager";
import IPLookup from "../components/virtualizor/IPLookup";
import MySqlRepairGuide from "../components/virtualizor/MySqlRepairGuide";
import CronManager from "../components/virtualizor/CronManager";
import PowerDNSConfigurator from "../components/virtualizor/PowerDNSConfigurator";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("network");
  const [searchQuery, setSearchQuery] = useState("");

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={24} />, component: <NetworkConfigGenerator /> },
    { id: "iplookup", name: "IP Lookup for Virtualizor Servers", icon: <Globe size={24} />, component: <IPLookup /> },
    { id: "settings", name: "Virtualizor Installation Commands Generator", icon: <Terminal size={24} />, component: <VirtualizorCommandGenerator /> },
    { id: "replies", name: "Common Ticket Replies", icon: <FileText size={24} />, component: <TicketManager /> },
    { id: "mysql", name: "MySQL Repair Guide", icon: <Database size={24} />, component: <MySqlRepairGuide /> },
    { id: "cron", name: "Cron Manager", icon: <Settings size={24} />, component: <CronManager /> },
    { id: "powerdns", name: "PowerDNS Configurator", icon: <Server size={24} />, component: <PowerDNSConfigurator /> },
  ];

  // Filter tools based on search query
  const filteredTools = tools.filter((tool) => tool.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="container mx-auto p-4 sm:p-8 bg-gray-900 min-h-screen text-white">
      {/* Header */}
      <h1 className="text-2xl text-blue-400 text-center font-bold">
        Virtualizor Support Tools
      </h1>
      <p className="text-gray-400 text-center mb-4">
        Simplifying server management tasks for Virtualizor.
      </p>
      <p className="text-orange-500 font-semibold text-center">
        ⚠️  Note – This is for internal use only and not for public use. Also, this is not an official tool and is in the beta version. 
        If you fonund this URL from Anywhere do not use without consult with virtualizor Support Team.
      </p>

      {/* Mobile Dropdown */}
      <div className="block md:hidden mb-6">
        <select
          value={selectedTool}
          onChange={(e) => setSelectedTool(e.target.value)}
          className="w-full p-4 bg-gray-800 border border-gray-700 rounded-xl text-white text-lg font-medium 
          focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
        >
          {filteredTools.map((tool) => (
            <option key={tool.id} value={tool.id} className="bg-gray-800">
              {tool.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="hidden md:block w-full md:w-64 bg-gray-850 rounded-lg p-4 shadow-lg">
          <h2 className="text-lg text-white font-semibold mb-4">Tools</h2>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search tools..."
              className="w-full p-3 pl-10 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Tool List */}
          <ul className="space-y-2">
            {filteredTools.map((tool) => (
              <li
                key={tool.id}
                onClick={() => setSelectedTool(tool.id)}
                className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all duration-300 ease-in-out 
                ${selectedTool === tool.id 
                  ? "bg-blue-600 text-white shadow-lg scale-105" 
                  : "text-gray-400 hover:bg-gray-700 hover:scale-105"
                }`}
              >
                {tool.icon}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-850 rounded-xl p-6 shadow-md border border-gray-700">
          <h2 className="text-xl text-white font-semibold mb-6">
            {tools.find((tool) => tool.id === selectedTool)?.name}
          </h2>
          <div className="w-full">
            {tools.find((tool) => tool.id === selectedTool)?.component}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 text-center text-sm text-gray-400">
        Designed & Developed by{" "}
        <a
          href="https://dnyaneshwarshekade.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline transition-all duration-200 hover:text-blue-500"
        >
          dnyaneshwarshekade.github.io
        </a>
      </footer>
    </div>
  );
}
