import { useState, useEffect, useRef } from 'react';
import { Server, Terminal, Link } from 'lucide-react';

export default function PingTest() {
  const [ip, setIp] = useState('');
  const [pingData, setPingData] = useState([]); // Store all ping results
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isPinging, setIsPinging] = useState(false); // Track if ping is running
  const terminalRef = useRef(null); // Ref for auto-scrolling the terminal

  // Function to fetch ping data
  const fetchPingData = async () => {
    if (!ip.trim()) {
      setError('Please enter a valid IPv4 or IPv6 address');
      return;
    }

    // Format IPv6 address for URL
    const formattedIp = ip.includes(':') ? `[${ip}]` : ip;

    try {
      const response = await fetch(`https://api.agni-byte.com/pingtest.php?ip=${encodeURIComponent(formattedIp)}`);
      if (!response.ok) {
        throw new Error('Failed to ping the address');
      }

      const data = await response.json();
      setPingData((prev) => [...prev, data]); // Append new ping result
    } catch (err) {
      setError(err.message);
    }
  };

  // Start/stop ping interval
  useEffect(() => {
    let intervalId;

    if (isPinging) {
      setLoading(true);
      setError('');
      setPingData([]); // Clear previous ping data

      // Fetch ping data every 1 second
      intervalId = setInterval(fetchPingData, 1000);
    }

    // Cleanup interval on unmount or when pinging stops
    return () => {
      if (intervalId) clearInterval(intervalId);
      setLoading(false);
    };
  }, [isPinging, ip]);

  // Auto-scroll terminal to the bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [pingData]);

  // Start ping process
  const startPing = () => {
    if (!ip.trim()) {
      setError('Please enter a valid IPv4 or IPv6 address');
      return;
    }
    setIsPinging(true); // Start pinging
  };

  // Stop ping process
  const stopPing = () => {
    setIsPinging(false); // Stop pinging
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-800">
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">IPv4 &amp; IPv6 Ping Test</h1>
        </div>
        <a
          href="https://en.wikipedia.org/wiki/Ping_(networking_utility)"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          <Terminal className="h-4 w-4" />
          Ping Documentation
          <Link className="h-4 w-4" />
        </a>
      </header>

      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          placeholder="Enter IPv4 or IPv6 address"
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
          onKeyPress={(e) => e.key === 'Enter' && startPing()}
        />
        <button
          onClick={startPing}
          disabled={loading || isPinging || !ip.trim()}
          className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed"
        >
          {loading ? 'Pinging...' : 'Start Ping'}
        </button>
        <button
          onClick={stopPing}
          disabled={!isPinging}
          className="w-full md:w-auto p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed"
        >
          Stop Ping
        </button>
      </div>

      {error && (
        <div className="p-3 mb-4 bg-red-800/20 text-red-400 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Terminal-like Output */}
      <div
        ref={terminalRef}
        className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 font-mono text-sm text-green-400 overflow-y-auto max-h-96"
      >
        {pingData.length === 0 ? (
          <p>No ping data available. Enter an IP address and click &quot;Start Ping&quot; to begin.</p>
        ) : (
          pingData.map((data, i) => {
            const packetLoss = ((data.lost / data.sent) * 100).toFixed(2);
            return (
              <div key={i} className="mb-4">
                <p>
                  Pinging <span className="text-blue-400">{data.ip}</span> with {data.bytes} bytes of data:
                </p>
                {data.responses.map((response, j) => (
                  <p key={j}>
                    Reply from {response.from}: bytes={response.bytes} time={response.time}ms TTL={response.ttl}
                  </p>
                ))}
                <p>Ping statistics for {data.ip}:</p>
                <p>
                  Packets: Sent = {data.sent}, Received = {data.received}, Lost = {data.lost} (
                  <span className={packetLoss > 0 ? 'text-red-400' : 'text-green-400'}>
                    {packetLoss}% loss
                  </span>)
                </p>
                <p>
                  Approximate round trip times in milliseconds:
                  <br />
                  Minimum = {data.min}ms, Maximum = {data.max}ms, Average = {data.avg}ms
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}