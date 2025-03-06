import { useState, useRef, useEffect } from "react";
import { Settings, Network, FileText, Database, Terminal, Globe, Server, Search, ChevronDown } from "lucide-react";

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator";
import TicketManager from "../components/virtualizor/TicketManager";
import IPDomainLookup from "../components/virtualizor/IPDomainLookup";
import MySqlRepairGuide from "../components/virtualizor/MySqlRepairGuide";
import CronManager from "../components/virtualizor/CronManager";
import PowerDNSConfigurator from "../components/virtualizor/PowerDNSConfigurator";
import PortChecker from "../components/virtualizor/PortChecker";
// import DnsLookup from "../components/virtualizor/DnsLookup";
import VirtualizorAPI from "../components/virtualizor/VirtualizorAPI";
import TextCompareEditor from "../components/virtualizor/TextCompareEditor";
// import VerifyLicenseIframe from "../components/virtualizor/VerifyLicenseIframe";
// import BashScriptManager from "../components/virtualizor/BashScriptManager";
import Chatbot from "../components/virtualizor/Chatbot";
import TextCompare from "../components/virtualizor/TextCompare";



export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("network");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [shouldScroll, setShouldScroll] = useState(false);
  const contentRef = useRef(null);

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={24} />, component: <NetworkConfigGenerator /> },
    { id: "settings", name: "Virtualizor Installation Commands Generator", icon: <Terminal size={24} />, component: <VirtualizorCommandGenerator /> },
    { id: "port", name: "Port Checker", icon: <Network size={24} />, component: <PortChecker /> },
    // { id: "dns", name: "DNS Lookup", icon: <Search size={24} />, component: <DnsLookup /> },
    { id: "ipdomainlookup", name: "IP & Domain Lookup for Virtualizor Servers", icon: <Globe size={24} />, component: <IPDomainLookup /> },
    { id: "replies", name: "Common Ticket Replies", icon: <FileText size={24} />, component: <TicketManager /> },
    { id: "mysql", name: "MySQL Repair Guide", icon: <Database size={24} />, component: <MySqlRepairGuide /> },
    { id: "cron", name: "Cron Manager", icon: <Settings size={24} />, component: <CronManager /> },
    { id: "powerdns", name: "PowerDNS Configurator", icon: <Server size={24} />, component: <PowerDNSConfigurator /> },
    { id: "api", name: "Virtualizor API Tester", icon: <Terminal size={24} />, component: <VirtualizorAPI /> },
    // { id: "textcompare", name: "Text Compare Editor", icon: <Search size={24} />, component: <TextCompareEditor /> },
    // { id: "verifylicense", name: "Verify License", icon: <Settings size={24} />, component: <VerifyLicenseIframe /> },
    // { id: "bashscripts", name: "Bash Script Manager", icon: <Terminal size={24} />, component: <BashScriptManager /> },
    // { id: "chatbot", name: "Chatbot", icon: <Terminal size={24} />, component: <Chatbot /> },
    { id: "textcompare", name: "Text Compare", icon: <Terminal size={24} />, component: <TextCompare /> },
  ];

  // Check if content needs scrolling
  useEffect(() => {
    if (contentRef.current) {
      setShouldScroll(contentRef.current.scrollHeight > contentRef.current.clientHeight);
    }
  }, [selectedTool]);

  // Filter tools based on search query
  const filteredTools = tools.filter((tool) => tool.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-screen w-full flex flex-col bg-gray-900 text-white overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-6 flex-shrink-0">
        <h1 className="text-2xl text-blue-400 text-center font-bold">
          Virtualizor Support Tools
        </h1>
        <p className="text-gray-400 text-center">
          Simplifying server management tasks for Virtualizor.
        </p>
        <p className="text-orange-500 font-semibold text-center">
          ⚠️ Note – This is for internal use only and not for public use. If you found this URL, do not use it without consulting the Virtualizor Support Team.
        </p>
      </div>

      {/* Mobile Dropdown Selector */}
      <div className="md:hidden w-full px-4 mb-4 relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg text-lg font-medium 
    focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
        >
          {tools.find((tool) => tool.id === selectedTool)?.name || "Virtualizor"}
          <ChevronDown size={20} className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {isDropdownOpen && (
          <div className="absolute w-full bg-gray-800 border border-gray-700 rounded-lg mt-2 z-10 max-h-60 overflow-auto">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => {
                  setSelectedTool(tool.id);
                  setIsDropdownOpen(false);
                }}
                className="p-3 hover:bg-gray-700 cursor-pointer"
              >
                {tool.name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content - Dynamic Scrolling */}
      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar (Hidden on Mobile, Visible on Desktop) */}
        <div className="hidden md:flex w-64 bg-gray-850 p-4 shadow-lg flex-col overflow-auto">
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
          <ul className="space-y-2 flex-grow overflow-auto">
            {filteredTools.map((tool) => (
              <li
                key={tool.id}
                onClick={() => setSelectedTool(tool.id)}
                className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all duration-300 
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

        {/* Main Content - Scrolls Only If Needed */}
        <div
          ref={contentRef}
          className={`flex-1 bg-gray-850 rounded-xl p-6 shadow-md border border-gray-700 ${shouldScroll ? "overflow-auto" : "overflow-hidden"
            }`}
        >
          <h2 className="text-xl text-white font-semibold mb-6">
            {/* {tools.find((tool) => tool.id === selectedTool)?.name} */}
          </h2>
          <div className="w-full h-full">
            {tools.find((tool) => tool.id === selectedTool)?.component}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="p-4 text-center text-sm text-gray-400 flex-shrink-0">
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