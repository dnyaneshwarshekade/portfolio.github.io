import { useState, useEffect } from "react";
import { Settings, Network, FileText, Menu, X } from "lucide-react";

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator";
import TicketReplyStore from "../components/virtualizor/TicketReplyStore";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("network");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const tools = [
    { id: "network", name: "Network Config Generator", icon: <Network size={20} />, component: <NetworkConfigGenerator /> },
    { id: "settings", name: "Virtualizor Installation Commands Generator", icon: <Settings size={20} />, component: <VirtualizorCommandGenerator /> },
    { id: "replies", name: "Common Ticket Replies", icon: <FileText size={20} />, component: <TicketReplyStore /> },
  ];

  const selectedToolData = tools.find((tool) => tool.id === selectedTool);

  // Handle touch start (when user starts swiping)
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  // Handle touch move (detect swipe direction)
  const handleTouchMove = (e) => {
    if (!touchStartX) return;

    const touchEndX = e.touches[0].clientX;
    const diff = touchEndX - touchStartX;

    if (diff > 100) {
      setIsSidebarOpen(true); // Swipe right → Open sidebar
    } else if (diff < -100) {
      setIsSidebarOpen(false); // Swipe left → Close sidebar
    }

    setTouchStartX(null); // Reset touch
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (isSidebarOpen && !e.target.closest(".sidebar")) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isSidebarOpen]);

  return (
    <div
      className="flex flex-col h-screen bg-gray-900 text-white"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      {/* Header */}
      <header className="bg-gray-800 p-4 flex items-center justify-between md:justify-center">
        <button className="md:hidden text-white" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          <Menu size={24} />
        </button>

        <div className="text-center">
          <h1 className="text-2xl text-blue-400">Support Dashboard</h1>
          <p className="text-gray-300 text-sm">Select a tool to manage your server configurations.</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav
          className={`sidebar fixed top-0 left-0 h-full w-64 bg-gray-800 p-4 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg text-white font-semibold">Tools</h2>
            <button className="md:hidden text-white" onClick={() => setIsSidebarOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <ul className="space-y-2">
            {tools.map((tool) => (
              <li
                key={tool.id}
                onClick={() => {
                  setSelectedTool(tool.id);
                  setIsSidebarOpen(false);
                }}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
                  selectedTool === tool.id ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                {tool.icon}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 bg-gray-700 p-6 overflow-y-auto">
          <h2 className="text-xl text-white font-semibold mb-6">{selectedToolData?.name}</h2>
          <div className="w-full">{selectedToolData?.component}</div>
        </main>
      </div>
    </div>
  );
}