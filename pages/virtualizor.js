import { useState } from "react";
import { Settings, Network, FileText, Database, Terminal, Globe, Server } from "lucide-react";

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator";
import TicketManager from "../components/virtualizor/TicketManager";
import IPLookup from "../components/virtualizor/IPLookup";
import MySqlRepairGuide from "../components/virtualizor/MySqlRepairGuide";
import CronManager from "../components/virtualizor/CronManager";
import PowerDNSConfigurator from "../components/virtualizor/PowerDNSConfigurator";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("network");

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={20} />, component: <NetworkConfigGenerator /> },
    { id: "iplookup", name: "IP Lookup for virtulizor servers", icon: <Globe size={20} />, component: <IPLookup /> },
    { id: "settings", name: "Virtualizor Installation Commands Generator", icon: <Terminal size={20} />, component: <VirtualizorCommandGenerator /> },
    { id: "Replies", name: "Common Ticket Replies", icon: <FileText size={20} />, component: <TicketManager /> },
    { id: "mysql ", name: "MySQL Repairor", icon: <Database size={20} />, component: <MySqlRepairGuide /> },
    { id: "cron", name: "Cron Manager", icon: <Settings size={20} />, component: <CronManager /> },
    { id: "powerdns", name: "PowerDNS Configurator", icon: <Server size={20} />, component: <PowerDNSConfigurator /> },
  ];

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <h1 className="text-2xl text-blue-400 text-center">
        Virtualizor Support Tools to Simplify Work
      </h1>
      <p className="text-gray-300 text-center mb-2 sm:mb-4">
        Select a tool to manage your server configurations.
      </p>
      <p className="text-orange-500 font-bold text-center">
        Note – This is for internal use only and not for public use. Also, this is not an official tool and is in the beta version. 
        If you fonund this URL from Anywhere do not use without consult with virtualizor Support Team.
      </p>

      {/* Mobile Dropdown */}
      <div className="block md:hidden mb-6">
        <select
          value={selectedTool}
          onChange={(e) => setSelectedTool(e.target.value)}
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {tools.map((tool) => (
            <option key={tool.id} value={tool.id} className="bg-gray-800">
              {tool.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-full md:w-64 bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg text-white font-semibold mb-4">Tools</h2>
          <ul className="space-y-2">
            {tools.map((tool) => (
              <li
                key={tool.id}
                onClick={() => setSelectedTool(tool.id)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${selectedTool === tool.id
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
        <div className="flex-1 bg-gray-900 rounded-lg p-4 min-h-[60vh] sm:min-h-[80vh]">
          <h2 className="text-xl text-white font-semibold mb-6">
            {tools.find((tool) => tool.id === selectedTool)?.name}
          </h2>
          <div className="w-full">
            {tools.find((tool) => tool.id === selectedTool)?.component}
          </div>
        </div>
      </div>

      {/* Footer */}
      {/* <footer className="mt-8 text-center text-sm text-gray-400">
        Designed and developed by {" "}
        <a
          href="https://dnyaneshwarshekade.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          dnyaneshwarshekade.github.io
        </a>
      </footer> */}
    </div>
  );
}