import { useState } from 'react';
import { Search, FileText, Link, Clipboard, ChevronLeft, ChevronRight } from 'lucide-react';
import docsData from './JsonFolder/docklinks.json';

const DocManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredDocs = docsData.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDocs = filteredDocs.slice(indexOfFirstItem, indexOfLastItem);

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyLink = async () => {
    if (!selectedDoc) return;
    try {
      await navigator.clipboard.writeText(selectedDoc.link);
      showFeedback("Link copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    setSelectedDoc(null);
  };

  const handleOpenDoc = () => {
    if (selectedDoc) {
      window.open(selectedDoc.link, '_blank'); // Open link in a new tab
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        <header className="flex items-center gap-4 mb-4">
          <FileText className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl md:text-3xl font-bold">Document Manager</h1>
        </header>

        {/* Search Input */}
        <div className="mb-4">
          <div className="flex items-center bg-gray-800 rounded-lg px-4 py-3">
            <Search className="text-gray-400 h-5 w-5 mr-3" />
            <input
              type="text"
              placeholder="Search documents..."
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
          {/* Left Panel - List of Documents */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="overflow-auto flex-1 pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentDocs.map((doc) => (
                  <div
                    key={doc.title}
                    onClick={() => setSelectedDoc(doc)}
                    className={`group p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden ${
                      selectedDoc?.title === doc.title 
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-gray-700 hover:border-blue-400 hover:bg-gray-800'
                    }`}
                  >
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <Link className="h-5 w-5 text-blue-400" />
                        <h3 className="font-semibold text-lg">{doc.title}</h3>
                      </div>
                      <p className="text-sm text-gray-400 break-all">{doc.link}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-4 px-2 py-3 bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-400">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredDocs.length)} of {filteredDocs.length} documents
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

          {/* Right Panel - Terminal UI */}
          <div className="w-full md:w-1/3 bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <FileText className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Document Preview</h3>
              </div>
              <button
                onClick={copyLink}
                className="text-gray-400 hover:text-blue-400 transition-colors"
                disabled={!selectedDoc}
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>

            {selectedDoc ? (
              <div
                className="flex-grow bg-gray-900/50 p-4 rounded-lg overflow-auto flex flex-col items-center justify-center cursor-pointer"
                onClick={handleOpenDoc}
              >
                {/* Terminal UI with Animation */}
                <div className="flex flex-col items-center gap-4">
                  <FileText className="h-16 w-16 text-blue-400 animate-bounce" /> {/* Document Icon with Animation */}
                  <p className="text-gray-400 text-center">
                    Click here to open the document
                  </p>
                  <div className="w-full bg-gray-800 p-3 rounded-lg text-green-400 font-mono text-sm">
                    <code>{selectedDoc.link}</code>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center text-gray-400">
                Select a document to view its details
              </div>
            )}
          </div>
        </div>

        {/* Copy Feedback */}
        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default DocManager;