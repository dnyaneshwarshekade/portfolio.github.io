import React, { useState } from 'react';
import OpenAI from 'openai';

const Chatbot = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  // Initialize OpenAI client
  const openai = new OpenAI({
    apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY, // Store your API key in .env.local
    dangerouslyAllowBrowser: true, // Only for frontend testing; move to backend in production
  });

  // Function to handle sending messages
  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message to the chat
    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);

    // Call OpenAI API
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4', // Use GPT-4 or GPT-3.5-turbo
        messages: [
          {
            role: 'system',
            content:
              'You are a helpful assistant dedicated to Linux server virtualization and Linux server-related issues. Provide accurate and concise answers.',
          },
          ...messages,
          userMessage,
        ],
      });

      // Add assistant's response to the chat
      const assistantMessage = {
        role: 'assistant',
        content: response.choices[0].message.content,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error fetching response from OpenAI:', error);
    }

    // Clear input
    setInput('');
  };

  return (
    <div style={styles.chatbotContainer}>
      <div style={styles.chatWindow}>
        {messages.map((msg, index) => (
          <div key={index} style={msg.role === 'user' ? styles.userMessage : styles.assistantMessage}>
            <strong>{msg.role === 'user' ? 'You: ' : 'Assistant: '}</strong>
            {msg.content}
          </div>
        ))}
      </div>
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about Linux servers..."
          style={styles.input}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
};

// Basic styles for the chatbot
const styles = {
  chatbotContainer: {
    width: '400px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '10px',
    backgroundColor: '#f9f9f9',
  },
  chatWindow: {
    height: '300px',
    overflowY: 'auto',
    marginBottom: '10px',
    borderBottom: '1px solid #ccc',
  },
  userMessage: {
    textAlign: 'right',
    margin: '5px 0',
    color: '#333',
  },
  assistantMessage: {
    textAlign: 'left',
    margin: '5px 0',
    color: '#555',
  },
  inputContainer: {
    display: 'flex',
  },
  input: {
    flex: 1,
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    marginLeft: '10px',
    padding: '8px 12px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#007bff',
    color: '#fff',
    cursor: 'pointer',
  },
};

export default Chatbot;