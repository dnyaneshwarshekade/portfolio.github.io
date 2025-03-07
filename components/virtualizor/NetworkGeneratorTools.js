import { useState } from 'react';
import { Clipboard, Server, Book, ExternalLink } from "lucide-react";
import NetworkConfigGenerator from './NetworkConfigGenerator';
import VlanConfigGenerator from './VlanConfigGenerator';

const NetworkGenratorTools = () => {
  const [activeTab, setActiveTab] = useState('port'); // Set 'port' as the default active tab
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col w-full h-full bg-gray-900 text-gray-100 overflow-hidden p-4">

      {/* Mobile Menu Toggle Button */}
      <button
        className="md:hidden p-2 bg-gray-800 rounded-lg z-40 mb-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </svg>
      </button>

      {/* Tab Navigation */}
      <div
        className={`w-full flex flex-col md:flex-row justify-center gap-2 p-2 bg-gray-800 rounded-lg mb-4 ${
          isMobileMenuOpen ? 'block' : 'hidden md:flex'
        }`}
      >
        {[
          { id: 'port', label: 'Port Checker' },
          { id:  'NetworkConFigGenerator', label: 'KVM Bridge maker'},
          { id:  'Vlan', label: 'Vlan Genrator'},
  
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setIsMobileMenuOpen(false); // Close mobile menu on selection
            }}
            className={`cursor-pointer flex-1 p-2 rounded-lg text-center transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white scale-105'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:scale-105'
            }`}
          >
            <h2 className="text-sm font-semibold">{tab.label}</h2>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 w-full bg-gray-850 rounded-lg shadow-md border border-gray-700 p-4 overflow-y-auto">
        {activeTab === 'KVM' && <NetworkConfigGenerator />},
        {activeTab === 'port' && <VlanConfigGenerator />}
      </div>

    </div>
  );
};

export default NetworkGenratorTools;