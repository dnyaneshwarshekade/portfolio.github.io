import { useState, useEffect } from 'react';
import { Search, Terminal, Clipboard, Download, Server, ChevronLeft, ChevronRight } from 'lucide-react';

const BashScriptManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedScript, setSelectedScript] = useState(null);
  const [scripts, setScripts] = useState([]);
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Fetch scripts from the remote URL
  useEffect(() => {
    const fetchScripts = async () => {
      try {
        const response = await fetch('https://api.agni-byte.com/scripts/bashscript-names');
        const data = await response.json();
        setScripts(data.scripts); // Assuming the API returns { scripts: [...] }
      } catch (error) {
        console.error('Failed to fetch scripts:', error);
      }
    };
    fetchScripts();
  }, []);

  // Filter scripts based on search term
  const filteredScripts = scripts.filter(script =>
    script.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    script.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredScripts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentScripts = filteredScripts.slice(indexOfFirstItem, indexOfLastItem);

  // Show feedback for copying or downloading
  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  // Copy script content to clipboard
  const copyScript = async () => {
    if (!selectedScript) return;
    try {
      await navigator.clipboard.writeText(selectedScript.content);
      showFeedback("Script copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  // Download script
  const downloadScript = async () => {
    if (!selectedScript) return;
    try {
      const response = await fetch(`https://api.agni-byte.com/scripts/${selectedScript.name}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = selectedScript.name;
      a.click();
      window.URL.revokeObjectURL(url);
      showFeedback("Script downloaded!");
    } catch (err) {
      showFeedback("Failed to download!");
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    setSelectedScript(null);
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <header className="flex items-center gap-4 mb-4">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl md:text-3xl font-bold">Bash Script Manager</h1>
        </header>

        {/* Search Input */}
        <div className="mb-4">
          <div className="flex items-center bg-gray-800 rounded-lg px-4 py-3">
            <Search className="text-gray-400 h-5 w-5 mr-3" />
            <input
              type="text"
              placeholder="Search bash scripts..."
              className="w-full bg-transparent outline-none text-gray-100 placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow overflow-hidden flex flex-col md:flex-row gap-6">
          {/* Left Panel - List of Scripts */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="overflow-auto flex-1 pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentScripts.map((script) => (
                  <div
                    key={script.name}
                    onClick={() => setSelectedScript(script)}
                    className={`group p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden ${
                      selectedScript?.name === script.name 
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-gray-700 hover:border-blue-400 hover:bg-gray-800'
                    }`}
                  >
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <Terminal className="h-5 w-5 text-blue-400" />
                        <h3 className="font-semibold text-lg">{script.name}</h3>
                      </div>
                      <p className="text-sm text-gray-400">{script.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs px-2 py-1 bg-gray-700 rounded-md">
                          {script.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-4 px-2 py-3 bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-400">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredScripts.length)} of {filteredScripts.length} scripts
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

          {/* Right Panel - Script Preview */}
          <div className="w-full md:w-1/3 bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Script Preview</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyScript}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  disabled={!selectedScript}
                >
                  <Clipboard className="h-5 w-5" />
                </button>
                <button
                  onClick={downloadScript}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  disabled={!selectedScript}
                >
                  <Download className="h-5 w-5" />
                </button>
              </div>
            </div>

            {selectedScript ? (
              <div className="flex-grow bg-gray-900/50 p-4 rounded-lg overflow-auto">
                <code className="text-green-400 font-mono text-sm break-all">
                  {selectedScript.content}
                </code>
              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center text-gray-400">
                Select a script to view its content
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

export default BashScriptManager;