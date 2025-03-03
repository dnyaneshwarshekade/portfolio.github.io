import { useState } from 'react';
import { Search, Terminal, Clipboard, Clock, Server, ChevronLeft, ChevronRight } from 'lucide-react';
import cronsData from './crons.json';

const CronManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCron, setSelectedCron] = useState(null);
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredCrons = cronsData.crons.filter(cron =>
    cron.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cron.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredCrons.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCrons = filteredCrons.slice(indexOfFirstItem, indexOfLastItem);

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyCommand = async () => {
    if (!selectedCron) return;
    try {
      await navigator.clipboard.writeText(selectedCron.command);
      showFeedback("Command copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    setSelectedCron(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto h-[calc(100vh-3rem)] flex flex-col">
        <header className="flex items-center gap-4 mb-6">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-3xl font-bold">Virtualizor Cron Manager</h1>
        </header>

        <div className="mb-6 relative">
          <div className="flex items-center bg-gray-800 rounded-lg px-4 py-3">
            <Search className="text-gray-400 h-5 w-5 mr-3" />
            <input
              type="text"
              placeholder="Search cron jobs..."
              className="w-full bg-transparent outline-none text-gray-100 placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 flex-grow">
          {/* Left Column */}
          <div className="flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-2 flex-grow">
              {currentCrons.map((cron) => (
                <div
                  key={cron.name}
                  onClick={() => setSelectedCron(cron)}
                  className={`group p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden ${
                    selectedCron?.name === cron.name 
                      ? 'border-blue-500 bg-blue-900/20'
                      : 'border-gray-700 hover:border-blue-400 hover:bg-gray-800'
                  }`}
                >
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="h-5 w-5 text-blue-400" />
                      <h3 className="font-semibold text-lg">{cron.name}</h3>
                    </div>
                    <p className="text-sm text-gray-400">{cron.description}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-gray-700 rounded-md">
                        {cron.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-4 px-2 py-3 bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-400">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredCrons.length)} of {filteredCrons.length} crons
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:hover:bg-gray-700 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                
                <span className="px-3 py-1 bg-gray-700 rounded-lg">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:hover:bg-gray-700 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Command Preview */}
          <div className="bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Command Preview</h3>
              </div>
              <button
                onClick={copyCommand}
                className="text-gray-400 hover:text-blue-400 transition-colors"
                disabled={!selectedCron}
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>

            {selectedCron ? (
              <div className="flex-grow bg-gray-900/50 p-4 rounded-lg overflow-auto">
                <code className="text-green-400 font-mono text-sm break-all">
                  {selectedCron.command}
                </code>
              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center text-gray-400">
                Select a cron job to view its command
              </div>
            )}
          </div>
        </div>

        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default CronManager;