import { useState } from 'react';
import { Clipboard, Server, Book, ExternalLink } from "lucide-react";
import IPv4Calculator from './IPv4Calculator';
import IPv6Calculator from './IPv6Calculator';
import IPDomainLookup from './IPDomainLookup';
import PortChecker from './PortChecker';
import DnsLookup from './DnsLookup';

const NetworkTools = () => {
  const [activeTab, setActiveTab] = useState('port'); // Set 'port' as the default active tab
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col w-full h-full bg-gray-900 text-gray-100 overflow-hidden">

      {/* Mobile Menu Toggle Button */}
      <button
        className="md:hidden fixed top-4 right-4 p-2 bg-gray-800 rounded-lg z-40"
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

      {/* Fixed Tab Navigation */}
      <div
        className={`fixed top-0 left-0 right-0 w-full flex flex-col md:flex-row justify-center gap-2 sm:gap-4 p-2 sm:p-4 bg-gray-900 z-20 ${
          isMobileMenuOpen ? 'block' : 'hidden md:flex'
        }`}
      >
        {[
          { id: 'port', label: 'Virtualizor Port Checker' },
          { id: 'lookup', label: 'IP & Domain Lookup' },
          { id: 'ipv4', label: 'IPv4 Calculator' },
          { id: 'ipv6', label: 'IPv6 Calculator' },
          { id: 'dns', label: 'DNS Lookup' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setIsMobileMenuOpen(false); // Close mobile menu on selection
            }}
            className={`cursor-pointer flex-1 min-w-[150px] sm:min-w-[200px] p-2 sm:p-4 rounded-lg shadow-lg text-center transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white scale-105'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:scale-105'
            }`}
          >
            <h2 className="text-sm sm:text-lg font-semibold">{tab.label}</h2>
          </button>
        ))}
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 overflow-y-auto bg-gray-850 rounded-lg shadow-md border border-gray-700 mt-16 md:mt-20 z-10">
        {activeTab === 'port' && <PortChecker />}
        {activeTab === 'ipv4' && <IPv4Calculator />}
        {activeTab === 'ipv6' && <IPv6Calculator />}
        {activeTab === 'lookup' && <IPDomainLookup />}
        {activeTab === 'dns' && <DnsLookup />}
      </div>

    </div>
  );
};

export default NetworkTools;