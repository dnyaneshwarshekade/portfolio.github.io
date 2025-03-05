import { useState } from "react";
import { Clipboard, ClipboardCheck } from "lucide-react";

const PortChecker = () => {
  const [host, setHost] = useState("");
  const [port, setPort] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const checkPort = async () => {
    if (!host || !port) {
      setError("Please enter both Host and Port.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`https://portchecker.io/api/${host}/${port}`);
      const data = await response.json();

      if (data.error) {
        setError(data.message || "Failed to check port.");
      } else {
        setResult(data);
      }
    } catch (err) {
      console.error("Error checking port:", err);
      setError("An error occurred while checking the port.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-800">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Port Checker</h2>

      {/* Host and Port Input */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="Enter Host (e.g., example.com or 192.168.1.1)"
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
        />
        <input
          type="number"
          value={port}
          onChange={(e) => setPort(e.target.value)}
          placeholder="Enter Port Number"
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
        />
        <button
          onClick={checkPort}
          disabled={loading}
          className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {loading ? "Checking..." : "Check Port"}
        </button>
      </div>

      {error && <p className="text-red-400 text-center mb-4 text-sm sm:text-base">{error}</p>}

      {result && (
        <div className="space-y-4">
          <h3 className="text-lg md:text-xl font-semibold text-white text-center">Port Check Result</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailItem label="Host" value={result.host} />
            <DetailItem label="Port" value={result.port} />
            <DetailItem label="Status" value={result.status} />
            <DetailItem label="Protocol" value={result.protocol} />
            <DetailItem label="Latency" value={result.latency} />
            <DetailItem label="Service" value={result.service} />
          </div>

          {/* Copy Result Button */}
          <div className="flex justify-center">
            <button
              onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
              className="flex items-center gap-2 p-2 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition"
            >
              {copied ? (
                <>
                  <ClipboardCheck size={18} color="green" />
                  <span className="text-sm text-gray-200">Copied!</span>
                </>
              ) : (
                <>
                  <Clipboard size={18} />
                  <span className="text-sm text-gray-200">Copy Result</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg shadow-md">
    <p className="text-xs text-gray-400">{label}</p>
    <p className="text-sm font-semibold text-gray-200">{value || "N/A"}</p>
  </div>
);

export default PortChecker;