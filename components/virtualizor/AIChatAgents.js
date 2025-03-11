import { useState } from 'react';
import { MessageCircle, Bot, Code, Search } from 'lucide-react';

const AIChatAgents = () => {
  const aiAgents = [
    { name: 'ChatGPT', icon: <MessageCircle className="h-8 w-8 text-green-400" />, url: 'https://chat.openai.com' },
    { name: 'Copilot', icon: <Code className="h-8 w-8 text-blue-400" />, url: 'https://copilot.github.com' },
    { name: 'DeepSeek', icon: <Search className="h-8 w-8 text-purple-400" />, url: 'https://deepseek.com' },
    { name: 'Meta AI', icon: <Bot className="h-8 w-8 text-red-400" />, url: 'https://meta.ai' },
    // Add more AI agents as needed
  ];

  const handleOpenAgent = (agent) => {
    window.open(agent.url, '_blank'); // Open link in a new tab
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <header className="flex items-center gap-4 mb-4">
          <Bot className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl md:text-3xl font-bold">AI Chat Agents</h1>
        </header>

        {/* Main Content */}
        <div className="flex-grow overflow-hidden flex flex-col">
          <div className="overflow-auto flex-1 pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiAgents.map((agent) => (
                <div
                  key={agent.name}
                  onClick={() => handleOpenAgent(agent)}
                  className="group p-4 rounded-xl border border-gray-700 cursor-pointer transition-all hover:border-blue-400 hover:bg-gray-800"
                >
                  <div className="flex items-center gap-3 mb-2">
                    {agent.icon}
                    <h3 className="font-semibold text-lg">{agent.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatAgents;