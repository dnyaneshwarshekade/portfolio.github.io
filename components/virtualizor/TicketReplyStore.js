import React, { useState, useEffect } from 'react';

const TicketReplyStore = () => {
  const [ticketReplies, setTicketReplies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const repliesPerPage = 5;

  // Fetch and parse the XML file
  const fetchTicketReplies = () => {
    fetch('/ticketReplies.xml') // Path to your XML file in the public folder
      .then((response) => response.text())
      .then((data) => {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(data, 'text/xml');
        const replies = Array.from(xmlDoc.getElementsByTagName('reply')).map((reply) => ({
          id: reply.getAttribute('id'),
          category: reply.getAttribute('category') || 'Uncategorized',
          definition: reply.getElementsByTagName('definition')[0].textContent,
          text: reply.getElementsByTagName('text')[0].textContent,
        }));
        setTicketReplies(replies);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching XML:', error);
        setError('Failed to load ticket replies. Please try again later.');
        setLoading(false);
      });
  };

  // Polling: Fetch data every 5 seconds
  useEffect(() => {
    fetchTicketReplies(); // Initial fetch
    const interval = setInterval(fetchTicketReplies, 5000); // Poll every 5 seconds
    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  // Filter and search replies
  const filteredReplies = ticketReplies
    .filter((reply) => {
      const matchesSearch = reply.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           reply.text.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || reply.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

  // Pagination
  const indexOfLastReply = currentPage * repliesPerPage;
  const indexOfFirstReply = indexOfLastReply - repliesPerPage;
  const currentReplies = filteredReplies.slice(indexOfFirstReply, indexOfLastReply);

  const totalPages = Math.ceil(filteredReplies.length / repliesPerPage);

  // Copy ticket text to clipboard
  const copyToClipboard = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('Ticket text copied to clipboard!'))
        .catch((err) => {
          console.error('Failed to copy text: ', err);
          showToast('Failed to copy text to clipboard.');
        });
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('Ticket text copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy text: ', err);
        showToast('Failed to copy text to clipboard.');
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  // Show toast notification
  const showToast = (message) => {
    const toast = document.createElement('div');
    toast.className = `toast ${darkMode ? 'toast-dark' : 'toast-light'}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 3000);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div style={darkMode ? styles.containerDark : styles.container}>
      <h1 style={darkMode ? styles.titleDark : styles.title}>Ticket Reply Store</h1>
      <button
        onClick={toggleDarkMode}
        style={darkMode ? styles.darkModeButtonDark : styles.darkModeButton}
      >
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search replies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={darkMode ? styles.searchInputDark : styles.searchInput}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={darkMode ? styles.selectInputDark : styles.selectInput}
        >
          <option value="All">All Categories</option>
          {[...new Set(ticketReplies.map((reply) => reply.category))].map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <p style={styles.loading}>Loading...</p>
      ) : error ? (
        <p style={styles.error}>{error}</p>
      ) : (
        <>
          <div style={styles.replyList}>
            {currentReplies.map((reply) => (
              <div
                key={reply.id}
                style={darkMode ? styles.replyItemDark : styles.replyItem}
                onClick={() => copyToClipboard(reply.text)}
              >
                <h3 style={darkMode ? styles.definitionDark : styles.definition}>
                  {reply.definition}
                </h3>
                <p style={darkMode ? styles.textDark : styles.text}>{reply.text}</p>
                <span style={styles.category}>{reply.category}</span>
              </div>
            ))}
          </div>
          <div style={styles.pagination}>
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              style={darkMode ? styles.paginationButtonDark : styles.paginationButton}
            >
              Previous
            </button>
            <span style={darkMode ? styles.pageInfoDark : styles.pageInfo}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              style={darkMode ? styles.paginationButtonDark : styles.paginationButton}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// Styles
const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '1rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
  },
  containerDark: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '1rem',
    backgroundColor: '#333',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(255, 255, 255, 0.1)',
    color: '#fff',
  },
  title: {
    textAlign: 'center',
    color: '#333',
  },
  titleDark: {
    textAlign: 'center',
    color: '#fff',
  },
  darkModeButton: {
    display: 'block',
    margin: '0 auto 1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#007acc',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  darkModeButtonDark: {
    display: 'block',
    margin: '0 auto 1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#555',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  controls: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1rem',
  },
  searchInput: {
    flex: 1,
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  searchInputDark: {
    flex: 1,
    padding: '0.5rem',
    border: '1px solid #555',
    borderRadius: '4px',
    backgroundColor: '#444',
    color: '#fff',
  },
  selectInput: {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  selectInputDark: {
    padding: '0.5rem',
    border: '1px solid #555',
    borderRadius: '4px',
    backgroundColor: '#444',
    color: '#fff',
  },
  replyList: {
    marginTop: '1rem',
  },
  replyItem: {
    padding: '1rem',
    marginBottom: '1rem',
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  replyItemDark: {
    padding: '1rem',
    marginBottom: '1rem',
    backgroundColor: '#444',
    border: '1px solid #555',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  definition: {
    margin: '0 0 0.5rem 0',
    color: '#007acc',
  },
  definitionDark: {
    margin: '0 0 0.5rem 0',
    color: '#1e90ff',
  },
  text: {
    margin: '0',
    color: '#555',
  },
  textDark: {
    margin: '0',
    color: '#ddd',
  },
  category: {
    display: 'block',
    marginTop: '0.5rem',
    fontSize: '0.875rem',
    color: '#888',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '1rem',
  },
  paginationButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#007acc',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  paginationButtonDark: {
    padding: '0.5rem 1rem',
    backgroundColor: '#555',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  pageInfo: {
    color: '#333',
  },
  pageInfoDark: {
    color: '#fff',
  },
  loading: {
    textAlign: 'center',
    color: '#007acc',
  },
  error: {
    textAlign: 'center',
    color: '#ff0000',
  },
};

export default TicketReplyStore;