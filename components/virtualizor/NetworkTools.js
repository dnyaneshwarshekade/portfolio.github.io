import { useState } from 'react';
import IPv4Calculator from './IPv4Calculator';
import IPv6Calculator from './IPv6Calculator';
import IPDomainLookup from './IPDomainLookup';
import PortChecker from './PortChecker';
import DnsLookup from './DnsLookup';
import PingTest from './PingTest';
import SSLChecker from './SSLChecker';
import DMARCChecker from './DMARCChecker'; // Import the new DMARCChecker component

const NetworkTools = () => {
  const [activeTab, setActiveTab] = useState('port'); // Default tab
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col w-full h-screen bg-gray-900 text-gray-100 p-4">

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
          { id: 'dns', label: 'DNS Lookup' },          
          { id: 'lookup', label: 'IP & Domain Lookup' },
          { id: 'ssl', label: 'SSL Checker' },
          { id: 'ping', label: 'Server Ping Test' },
          { id: 'ipv4', label: 'IPv4 Calculator' },
          { id: 'ipv6', label: 'IPv6 Calculator' },
          { id: 'dmarc', label: 'DMARC Checker' }, // Add DMARC Checker tab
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

      {/* Content Area - Fullscreen on mobile */}
      <div className="flex-grow w-full h-full bg-gray-850 rounded-lg shadow-md border border-gray-700 p-4 overflow-y-auto">
        {activeTab === 'port' && <PortChecker />}
        {activeTab === 'dns' && <DnsLookup />}
        {activeTab === 'lookup' && <IPDomainLookup />}
        {activeTab === 'ssl' && <SSLChecker />}
        {activeTab === 'ping' && <PingTest />}
        {activeTab === 'ipv4' && <IPv4Calculator />}
        {activeTab === 'ipv6' && <IPv6Calculator />}
        {activeTab === 'dmarc' && <DMARCChecker />}
      </div>

    </div>
  );
};

export default NetworkTools;