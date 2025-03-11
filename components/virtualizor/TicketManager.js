import { useState, useEffect } from 'react';
import { ClipboardIcon } from '@heroicons/react/24/outline';
import { Book, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
// import { LanguageTool } from 'language-tool-node'; // Grammar checker library

const TicketManager = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [copied, setCopied] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [editedBody, setEditedBody] = useState('');
  const [grammarErrors, setGrammarErrors] = useState([]); // Store grammar errors
  const ticketsPerPage = 10;

  // Initialize LanguageTool
  // const languageTool = new LanguageTool();

  useEffect(() => {
    const loadTickets = async () => {
      const cachedTickets = localStorage.getItem('cachedTickets');
      if (cachedTickets) {
        setTickets(JSON.parse(cachedTickets));
      } else {
        const response = await import('./JsonFolder/tickets.json');
        setTickets(response.default);
        localStorage.setItem('cachedTickets', JSON.stringify(response.default));
      }
    };
    loadTickets();
  }, []);

  const filteredTickets = tickets.filter(ticket => {
    const query = searchQuery.toLowerCase();
    return (
      ticket.id.toLowerCase().includes(query) ||
      ticket.subject.toLowerCase().includes(query) ||
      ticket.body.toLowerCase().includes(query)
    );
  });

  const indexOfLastTicket = currentPage * ticketsPerPage;
  const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;
  const currentTickets = filteredTickets.slice(indexOfFirstTicket, indexOfLastTicket);
  const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleEditAndCopy = () => {
    copyToClipboard(editedBody);
  };

  // Grammar check function
  const checkGrammar = async () => {
    try {
      const matches = await languageTool.check(editedBody);
      setGrammarErrors(matches);
    } catch (error) {
      console.error('Error checking grammar:', error);
    }
  };

  // Highlight grammar errors in the textarea
  const highlightErrors = (text, errors) => {
    let highlightedText = text;
    errors.forEach((error) => {
      const { offset, length, message } = error;
      const errorText = text.slice(offset, offset + length);
      const highlightedError = `<span class="bg-red-500 text-white" title="${message}">${errorText}</span>`;
      highlightedText = highlightedText.replace(errorText, highlightedError);
    });
    return highlightedText;
  };

  return (
    <div className="p-4 max-w-6xl mx-auto text-white bg-gray-900 min-h-screen">
      {copied && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in">
          Copied to clipboard!
        </div>
      )}

      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Book className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">Virtualizor Ticket Replies</h1>
        </div>
        <a
          href="https://softaculous.deskuss.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          <Book className="h-4 w-4" />
          Official Ticketing Tool
          <ExternalLink className="h-4 w-4" />
        </a>
      </header>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search tickets by ID, subject, or content..."
          className="w-full p-2 border rounded bg-gray-800 text-white placeholder-gray-400 border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentTickets.map(ticket => (
          <div
            key={ticket.id}
            className="border border-gray-700 rounded p-4 bg-gray-800 hover:bg-gray-700 cursor-pointer transition-all duration-200 relative group"
            onClick={() => {
              setSelectedTicket(ticket);
              setEditedBody(ticket.body);
              setGrammarErrors([]); // Clear grammar errors when selecting a new ticket
            }}
          >
            <div className="font-medium text-lg">{ticket.subject}</div>
            <div className="text-sm text-gray-400 line-clamp-2 mb-2">{ticket.body}</div>
            <button
              className="absolute top-2 right-2 p-1 bg-gray-700 hover:bg-gray-600 rounded transition-all duration-200 group-hover:opacity-100 opacity-0"
              onClick={(e) => {
                e.stopPropagation();
                copyToClipboard(ticket.body);
              }}
            >
              <ClipboardIcon className={`h-5 w-5 text-white ${copied ? 'animate-pulse-green' : ''}`} />
            </button>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-4 px-2 py-3 bg-gray-800 rounded-lg">
        <div className="text-sm text-gray-400">
          Showing {indexOfFirstTicket + 1}-{Math.min(indexOfLastTicket, filteredTickets.length)} of {filteredTickets.length} tickets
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

      {selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 text-white rounded-lg p-6 max-w-2xl w-full border border-gray-700 relative">
            <h2 className="text-xl font-bold mb-4">{selectedTicket.subject}</h2>
            <textarea
              className="w-full p-2 border rounded bg-gray-700 text-white placeholder-gray-400 border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none mb-4"
              value={editedBody}
              onChange={(e) => setEditedBody(e.target.value)}
              rows={10}
            />
            {/* Display grammar errors */}
            {grammarErrors.length > 0 && (
              <div className="mb-4">
                <h3 className="text-lg font-semibold">Grammar Errors:</h3>
                <ul className="list-disc pl-6">
                  {grammarErrors.map((error, index) => (
                    <li key={index} className="text-sm text-red-400">
                      {error.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex gap-2">
              <button
                className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                onClick={handleEditAndCopy}
              >
                <ClipboardIcon className="h-5 w-5" />
                Copy Edited Text
              </button>
              <button
                className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                onClick={checkGrammar}
              >
                Check Grammar
              </button>
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                onClick={() => setSelectedTicket(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketManager;