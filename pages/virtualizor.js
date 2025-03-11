import { useState, useRef, useEffect } from "react";
import { Settings, Network, FileText, Database, Terminal, Server, Search, Menu, Download, ChevronLeft, ChevronRight } from "lucide-react";

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator.js";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator.js";
import TicketManager from "../components/virtualizor/TicketManager.js";
import IPDomainLookup from "../components/virtualizor/IPDomainLookup.js";
import MySqlRepairGuide from "../components/virtualizor/MySqlRepairGuide.js";
import CronManager from "../components/virtualizor/CronManager.js";
import PowerDNSConfigurator from "../components/virtualizor/PowerDNSConfigurator.js";
import PortChecker from "../components/virtualizor/PortChecker.js";
import VirtualizorAPI from "../components/virtualizor/VirtualizorAPI.js";
import TextCompareEditor from "../components/virtualizor/TextCompareEditor.js";
import NetworkTools from "../components/virtualizor/NetworkTools.js";
import IPv4Calculator from "../components/virtualizor/IPv4Calculator.js";
import IPv6Calculator from "../components/virtualizor/IPv6Calculator.js";
import DNSLookup from "../components/virtualizor/DnsLookup.js";
import PingTest from "../components/virtualizor/PingTest.js";
import VlanConfigGenerator from "../components/virtualizor/VlanConfigGenerator.js";
import OSISOList from "../components/virtualizor/OSISOList.js";
import SSLChecker from "../components/virtualizor/SSLChecker.js";
import TawkTo from "../components/virtualizor/TawkTo.js";
import DocManager from "../components/virtualizor/DocManager.js";
import AIChatAgents from "../components/virtualizor/AIChatAgents.js";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("networking");
  const [networkingTool, setNetworkingTool] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [shouldScroll, setShouldScroll] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Sidebar is open by default on desktop
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); // Collapsed state for desktop
  const contentRef = useRef(null);

  const tools = [
    {
      id: "networking",
      name: "Networking Lookup Tools",
      icon: <Network size={20} />,
      component: (
        <>
          {networkingTool === "all" && <NetworkTools />}
          {networkingTool === "port" && <PortChecker />}
          {networkingTool === "lookup" && <IPDomainLookup />}
          {networkingTool === "dns" && <DNSLookup />}
          {networkingTool === "ssl" && <SSLChecker />}
          {networkingTool === "ipv4" && <IPv4Calculator />}
          {networkingTool === "ipv6" && <IPv6Calculator />}
          {networkingTool === "ping" && <PingTest />}
        </>
      ),
    },
    { id: "network", name: "Network KVM Bridge Generator", icon: <Network size={20} />, component: <NetworkConfigGenerator /> },
    { id: "vlan", name: "VLAN Config Generator", icon: <Network size={20} />, component: <VlanConfigGenerator /> },
    { id: "settings", name: "Virtualizor Installation Commands Generator", icon: <Terminal size={20} />, component: <VirtualizorCommandGenerator /> },
    { id: "docmanager", name: "Virtualizor Documents", icon: <FileText size={20} />, component: <DocManager /> },
    { id: "replies", name: "Ticket Reply Template manager", icon: <FileText size={20} />, component: <TicketManager /> },
    { id: "mysql", name: "MySQL Repair Guide", icon: <Database size={20} />, component: <MySqlRepairGuide /> },
    { id: "OSISOlist", name: "Download the ISO", icon: <Download size={20} />, component: <OSISOList /> },
    { id: "cron", name: "Cron Manager", icon: <Settings size={20} />, component: <CronManager /> },
    { id: "powerdns", name: "PowerDNS Configurator", icon: <Server size={20} />, component: <PowerDNSConfigurator /> },
    { id: "aichat", name: "AI chats", icon: <Terminal size={20} />, component: <AIChatAgents /> },
    { id: "textcompare", name: "Text Compare Editor", icon: <Search size={20} />, component: <TextCompareEditor /> },
  ];

  useEffect(() => {
    if (contentRef.current) {
      setShouldScroll(contentRef.current.scrollHeight > contentRef.current.clientHeight);
    }
  }, [selectedTool, networkingTool]);

  const filteredTools = tools.filter((tool) => tool.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-screen w-full flex flex-col bg-gray-900 text-white overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:flex-shrink-0">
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

      {/* Main Content */}
      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar Toggle Button for Mobile */}
        <button
          className="md:hidden fixed top-4 left-4 p-2 bg-gray-800 rounded-lg z-50"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Menu size={24} />
        </button>

        {/* Backdrop for Mobile Sidebar */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed md:relative w-64 bg-gray-850 p-4 shadow-lg flex flex-col transform transition-all duration-300 ease-in-out sidebar ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          } ${isSidebarCollapsed ? "md:w-20" : "md:w-64"}`} // Collapsed state for desktop
          style={{ height: "calc(100vh - 8rem)" }}
        >
          {/* Sidebar Toggle Button for Desktop */}
          <button
            className="hidden md:block absolute -right-3 top-4 p-2 bg-gray-800 rounded-full z-50"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          >
            {isSidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>

          {/* Sidebar content */}
          <div className="flex-shrink-0">
            <h2 className={`text-lg text-white font-semibold mb-4 ${isSidebarCollapsed ? "hidden" : "block"}`}>Tools</h2>
            <div className={`relative mb-4 ${isSidebarCollapsed ? "hidden" : "block"}`}>
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search tools..."
                className="w-full p-3 pl-10 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Networking Tools Dropdown */}
            {selectedTool === "networking" && (
              <div className={`mb-4 ${isSidebarCollapsed ? "hidden" : "block"}`}>
                <h3 className="text-gray-400 text-sm font-semibold">Select Networking Tool:</h3>
                <select
                  className="w-full mt-2 p-2 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={networkingTool}
                  onChange={(e) => setNetworkingTool(e.target.value)}
                >
                  <option value="all">All Networking Tools</option>
                  <option value="ipv4">IPv4 Calculator</option>
                  <option value="ipv6">IPv6 Calculator</option>
                  <option value="lookup">IP & Domain Lookup</option>
                  <option value="ssl">SSL checker</option>
                  <option value="port">Port Checker</option>
                  <option value="dns">DNS Lookup</option>
                  <option value="ping">Server Ping Test</option>
                </select>
              </div>
            )}
          </div>

          {/* Scrollable Navigation List */}
          <ul className="flex-grow overflow-auto">
            {filteredTools.map((tool) => (
              <li
                key={tool.id}
                onClick={() => {
                  setSelectedTool(tool.id);
                  setIsSidebarOpen(false);
                }}
                className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all duration-300 
                ${selectedTool === tool.id ? "bg-blue-600 text-white shadow-lg scale-105" : "text-gray-400 hover:bg-gray-700 hover:scale-105"}`}
              >
                {tool.icon}
                <span className={`${isSidebarCollapsed ? "hidden" : "block"}`}>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div
          ref={contentRef}
          className={`flex-1 bg-gray-850 rounded-xl shadow border border-gray-700 overflow-auto ${
            shouldScroll ? "overflow-auto" : "overflow-hidden"
          } ${isSidebarOpen ? "" : ""}`} // Apply blur class conditionally
        >
          <div className="w-full h-full">
            {tools.find((tool) => tool.id === selectedTool)?.component}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="p-2 text-center text-xs text-gray-400 bg-gray-850">
        Designed & Developed by <a href="https://dnyaneshwarshekade.github.io" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">dnyaneshwarshekade.github.io</a> | Have an Suggestion? Share it <a href="https://dnyaneshwarshekade.github.io/#contact" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">here</a>.
      </footer>

      {/* Tawk.to Script */}
      <TawkTo />
    </div>
  );
}