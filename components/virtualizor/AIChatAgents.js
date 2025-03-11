import { useState } from 'react';
import { MessageCircle, Bot, Code, Search, Maximize, Minimize, Terminal } from 'lucide-react';

const AIChatAgents = () => {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const aiAgents = [
    { name: 'ChatGPT', icon: <MessageCircle className="h-8 w-8 text-green-400" />, url: 'https://chat.openai.com' },
    { name: 'Copilot', icon: <Code className="h-8 w-8 text-blue-400" />, url: 'https://copilot.github.com' },
    { name: 'DeepSeek', icon: <Search className="h-8 w-8 text-purple-400" />, url: 'https://deepseek.com' },
    { name: 'Meta AI', icon: <Bot className="h-8 w-8 text-red-400" />, url: 'https://meta.ai' },
    // Add more AI agents as needed
  ];

  const handleOpenAgent = (agent) => {
    setSelectedAgent(agent);
  };

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  return (
    <div className={`h-full w-full flex flex-col bg-gray-900 text-gray-100 p-6 ${isFullScreen ? 'fixed inset-0 z-50' : ''}`}>
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <header className="flex items-center gap-4 mb-4">
          <Bot className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl md:text-3xl font-bold">AI Chat Agents</h1>
        </header>

        {/* Main Content */}
        <div className="flex-grow overflow-hidden flex flex-col md:flex-row gap-6">
          {/* Left Panel - List of AI Agents */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="overflow-auto flex-1 pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aiAgents.map((agent) => (
                  <div
                    key={agent.name}
                    onClick={() => handleOpenAgent(agent)}
                    className={`group p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden ${
                      selectedAgent?.name === agent.name
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-gray-700 hover:border-blue-400 hover:bg-gray-800'
                    }`}
                  >
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        {agent.icon}
                        <h3 className="font-semibold text-lg">{agent.name}</h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Browser-like Console UI */}
          <div className={`w-full md:w-2/3 bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col min-h-0 ${isFullScreen ? 'h-screen' : ''}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">AI Console</h3>
              </div>
              <button
                onClick={toggleFullScreen}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                {isFullScreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
              </button>
            </div>

            {selectedAgent ? (
              <div className="flex-grow bg-gray-900/50 p-4 rounded-lg overflow-auto flex flex-col">
                {/* Terminal-like UI */}
                <div className="flex-grow bg-gray-800 p-4 rounded-lg text-green-400 font-mono text-sm overflow-auto">
                  <p className="mb-2">Connecting to {selectedAgent.name}...</p>
                  <p className="mb-2">This service cannot be embedded due to security restrictions.</p>
                  <p>
                    Please{' '}
                    <a
                      href={selectedAgent.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      click here
                    </a>{' '}
                    to open {selectedAgent.name} in a new tab.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center text-gray-400">
                Select an AI agent to start chatting
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatAgents;