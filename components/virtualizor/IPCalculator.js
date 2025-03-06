import { useState } from 'react';
import IPv4Calculator from './IPv4Calculator';
import IPv6Calculator from './IPv6Calculator';
import IPDomainLookup from './IPDomainLookup';
import PortChecker from './PortChecker';

const IPCalculator = () => {
  const [activeTab, setActiveTab] = useState('ipv4');

  return (
    <div className="flex flex-col items-center justify-start w-full h-full bg-gray-900 text-gray-100 p-8">
      
      {/* Header */}
      <header className="w-full max-w-7xl text-center mb-8">
        <h1 className="text-4xl font-bold text-white">Networking Tools</h1>
      </header>

      {/* Full-Width Tab Navigation */}
      <div className="flex justify-center w-full max-w-5xl gap-6 mb-8 flex-wrap">
        {[
          { id: 'ipv4', label: 'IPv4 Calculator' },
          { id: 'ipv6', label: 'IPv6 Calculator' },
          { id: 'lookup', label: 'IP & Domain Lookup' },
          { id: 'port', label: 'Virtualizor Port Checker' }
        ].map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer flex-1 min-w-[200px] p-5 rounded-lg shadow-lg text-center transition-transform transform ${
              activeTab === tab.id 
                ? 'bg-blue-500 text-white scale-105' 
                : 'bg-gray-800 text-gray-300 hover:scale-105 hover:bg-gray-700'
            }`}
          >
            <h2 className="text-xl font-semibold">{tab.label}</h2>
          </div>
        ))}
      </div>

      {/* Full-Screen Content Area */}
      <div className="flex-grow w-full max-w-7xl bg-gray-800 p-6 rounded-lg shadow-md">
        {activeTab === 'ipv4' && <IPv4Calculator />}
        {activeTab === 'ipv6' && <IPv6Calculator />}
        {activeTab === 'lookup' && <IPDomainLookup />}
        {activeTab === 'port' && <PortChecker />}
      </div>

    </div>
  );
};

export default IPCalculator;