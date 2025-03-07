import { useState } from 'react';
import { Clipboard, ClipboardCheck, Server, Terminal, Link } from 'lucide-react';

export default function PingTest() {
  const [ip, setIp] = useState('');
  const [pingData, setPingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null);

  const handlePing = async () => {
    if (!ip.trim()) {
      setError('Please enter a valid IPv4 or IPv6 address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulate a ping request (replace with actual API call)
      const response = await fetch(`https://api.agni-byte.com/pingtest.php?ip=${encodeURIComponent(ip)}`);
      if (!response.ok) {
        throw new Error('Failed to ping the address');
      }

      const data = await response.json();
      setPingData((prev) => [...prev, data]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-800">
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">IPv4 & IPv6 Ping Test</h1>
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
          onKeyPress={(e) => e.key === 'Enter' && handlePing()}
        />
        <button
          onClick={handlePing}
          disabled={loading}
          className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {loading ? 'Pinging...' : 'Ping'}
        </button>
      </div>

      {error && (
        <div className="p-3 mb-4 bg-red-800/20 text-red-400 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Terminal-like Output */}
      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
        <div className="font-mono text-sm text-green-400">
          {pingData.map((data, i) => (
            <div key={i} className="mb-2">
              <p>
                Pinging <span className="text-blue-400">{ip}</span> with {data.bytes} bytes of data:
              </p>
              {data.responses.map((response, j) => (
                <p key={j}>
                  Reply from {response.from}: bytes={response.bytes} time={response.time}ms TTL={response.ttl}
                </p>
              ))}
              <p>Ping statistics for {ip}:</p>
              <p>
                Packets: Sent = {data.sent}, Received = {data.received}, Lost = {data.lost} (
                {((data.lost / data.sent) * 100).toFixed(2)}% loss)
              </p>
              <p>
                Approximate round trip times in milliseconds:
                <br />
                Minimum = {data.min}ms, Maximum = {data.max}ms, Average = {data.avg}ms
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}