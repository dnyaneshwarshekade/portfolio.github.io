import { useState, useEffect } from 'react';
import { ClipboardIcon } from '@heroicons/react/24/outline';
import { Book, ExternalLink } from 'lucide-react';

const TicketManager = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [copied, setCopied] = useState(false); // State to handle copy confirmation

  useEffect(() => {
    const loadTickets = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const response = await import('./JsonFolder/tickets.json');
      setTickets(response.default);
      setIsLoading(false);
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

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true); // Show copy confirmation
      setTimeout(() => setCopied(false), 2000); // Hide confirmation after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="p-4 max-w-6xl mx-auto text-white bg-gray-900 min-h-screen">
      {/* Copy confirmation text */}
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
        {isLoading ? (
          <div className="text-center text-gray-400">Loading tickets...</div>
        ) : (
          filteredTickets.map(ticket => (
            <div
              key={ticket.id}
              className="border border-gray-700 rounded p-4 bg-gray-800 hover:bg-gray-700 cursor-pointer transition-all duration-200 relative group"
              onClick={() => setSelectedTicket(ticket)}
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
          ))
        )}
      </div>

      {selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 text-white rounded-lg p-6 max-w-2xl w-full border border-gray-700 relative">
            <h2 className="text-xl font-bold mb-4">{selectedTicket.subject}</h2>
            <p className="whitespace-pre-wrap mb-4">{selectedTicket.body}</p>
            <button
              className="absolute top-2 right-2 p-1 bg-gray-700 hover:bg-gray-600 rounded"
              onClick={() => copyToClipboard(selectedTicket.body)}
            >
              <ClipboardIcon className={`h-6 w-6 text-white ${copied ? 'animate-pulse-green' : ''}`} />
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4"
              onClick={() => setSelectedTicket(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketManager;