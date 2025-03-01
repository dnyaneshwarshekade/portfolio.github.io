"use client"; // Ensure it runs only on the client side

import { useState, useEffect } from "react";
import { Menu, X, Settings, Network, FileText, Sun, Moon, Bell, User, Search, Plus } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import i18next from "i18next";

import NetworkConfigGenerator from "../components/virtualizor/NetworkConfigGenerator";
import VirtualizorCommandGenerator from "../components/virtualizor/VirtualizorCommandGenerator";
import TicketReplyStore from "../components/virtualizor/TicketReplyStore";

export default function SupportPage() {
  const [selectedTool, setSelectedTool] = useState("network");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [tools, setTools] = useState([
    { id: "network", name: "Network Config Generator", icon: <Network size={20} />, component: <NetworkConfigGenerator /> },
    { id: "settings", name: "Virtualizor Installation Commands Generator", icon: <Settings size={20} />, component: <VirtualizorCommandGenerator /> },
    { id: "replies", name: "Common Ticket Replies", icon: <FileText size={20} />, component: <TicketReplyStore /> },
  ]);

  // Ensure localStorage only runs on the client-side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme");
      setDarkMode(storedTheme === "dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    }
  }, [darkMode]);

  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchMove = (e) => {
    if (!touchStartX) return;
    const touchEndX = e.touches[0].clientX;
    const diff = touchEndX - touchStartX;
    if (diff > 100) setIsSidebarOpen(true);
    else if (diff < -100) setIsSidebarOpen(false);
    setTouchStartX(null);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === "b") setIsSidebarOpen(true);
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const reorderedTools = [...tools];
    const [movedItem] = reorderedTools.splice(result.source.index, 1);
    reorderedTools.splice(result.destination.index, 0, movedItem);
    setTools(reorderedTools);
  };

  const filteredTools = tools.filter((tool) => tool.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className={`h-screen flex flex-col ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove}>
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Header */}
      <header className="bg-gray-800 p-4 flex items-center justify-between md:justify-center">
        <button className="md:hidden text-white" onClick={() => setIsSidebarOpen(!isSidebarOpen)}><Menu size={24} /></button>
        <div className="text-center">
          <h1 className="text-2xl text-blue-400">Support Dashboard</h1>
          <p className="text-gray-300 text-sm">Select a tool to manage your server configurations.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => toast.info("New Support Ticket!")}> <Bell size={24} className="text-yellow-400" /> </button>
          <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? <Sun size={24} /> : <Moon size={24} />}</button>
          <button><User size={24} /></button>
        </div>
      </header>

      {/* Sidebar */}
      <nav className={`fixed top-0 left-0 h-full w-64 bg-gray-800 p-4 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Tools</h2>
          <button className="md:hidden" onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
        </div>
        <input className="w-full p-2 mb-3 bg-gray-700 text-white rounded" placeholder="Search tools..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="tools">
            {(provided) => (
              <ul ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                {filteredTools.map((tool, index) => (
                  <Draggable key={tool.id} draggableId={tool.id} index={index}>
                    {(provided) => (
                      <li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} onClick={() => { setSelectedTool(tool.id); setIsSidebarOpen(false); }} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${selectedTool === tool.id ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-700"}`}>
                        {tool.icon}
                        <span>{tool.name}</span>
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </nav>

      {/* Main Content */}
      <main className="flex-1 bg-gray-700 p-6 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-6">{tools.find(tool => tool.id === selectedTool)?.name}</h2>
        <div className="w-full">{tools.find(tool => tool.id === selectedTool)?.component}</div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-5 right-5 bg-blue-500 p-3 rounded-full shadow-lg" onClick={() => setIsSidebarOpen(true)}><Plus size={24} className="text-white" /></button>
    </div>
  );
}