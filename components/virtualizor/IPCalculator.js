import { useState } from 'react';
import IPv4Calculator from './IPv4Calculator';
import IPv6Calculator from './IPv6Calculator';

const IPCalculator = () => {
  const [activeTab, setActiveTab] = useState('ipv4');

  return (
    <div className="h-full w-full flex flex-col bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <header className="flex items-center gap-4 mb-4">
          <h1 className="text-2xl md:text-3xl font-bold">IP Subnet Calculator</h1>
        </header>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('ipv4')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'ipv4' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            IPv4 Calculator
          </button>
          <button
            onClick={() => setActiveTab('ipv6')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'ipv6' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
            }`}
          >
            IPv6 Calculator
          </button>
        </div>

        {/* Render Active Tab */}
        {activeTab === 'ipv4' ? <IPv4Calculator /> : <IPv6Calculator />}
      </div>
    </div>
  );
};

export default IPCalculator;