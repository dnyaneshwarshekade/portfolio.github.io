import React, { useState, useEffect } from 'react';

const TicketReplyStore = () => {
  const [ticketReplies, setTicketReplies] = useState([]);

  // Fetch and parse the XML file
  const fetchTicketReplies = () => {
    fetch('/ticketReplies.json') // Path to your XML file in the public folder
      .then((response) => response.text())
      .then((data) => {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(data, 'text/xml');
        const replies = Array.from(xmlDoc.getElementsByTagName('reply')).map((reply) => ({
          definition: reply.getElementsByTagName('definition')[0].textContent,
          text: reply.getElementsByTagName('text')[0].textContent,
        }));
        setTicketReplies(replies);
      })
      .catch((error) => console.error('Error fetching XML:', error));
  };

  // Polling: Fetch data every 5 seconds
  useEffect(() => {
    fetchTicketReplies(); // Initial fetch
    const interval = setInterval(fetchTicketReplies, 5000); // Poll every 5 seconds
    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  // Copy ticket text to clipboard
  const copyToClipboard = (text) => {
    if (navigator.clipboard) {
      // Use the modern clipboard API
      navigator.clipboard
        .writeText(text)
        .then(() => {
          alert('Ticket text copied to clipboard!');
        })
        .catch((err) => {
          console.error('Failed to copy text: ', err);
          alert('Failed to copy text to clipboard.');
        });
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        alert('Ticket text copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy text to clipboard.');
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Ticket Reply Store</h1>
      <div style={styles.replyList}>
        {ticketReplies.map((reply, index) => (
          <div
            key={index}
            style={styles.replyItem}
            onClick={() => copyToClipboard(reply.text)}
          >
            <h3 style={styles.definition}>{reply.definition}</h3>
            <p style={styles.text}>{reply.text}</p>
          </div>
        ))}
      </div>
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
  title: {
    textAlign: 'center',
    color: '#333',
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
  replyItemHover: {
    backgroundColor: '#f0f0f0',
  },
  definition: {
    margin: '0 0 0.5rem 0',
    color: '#007acc',
  },
  text: {
    margin: '0',
    color: '#555',
  },
};

export default TicketReplyStore;