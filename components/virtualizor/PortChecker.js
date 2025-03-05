import { useState } from "react";
import { Clipboard, ClipboardCheck, Loader2 } from "lucide-react";

const PortChecker = () => {
  const [host, setHost] = useState("");
  const [port, setPort] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const isValidHost = (host) => {
    const ipPattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const domainPattern = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
    return ipPattern.test(host) || domainPattern.test(host);
  };

  const checkPort = async () => {
    if (!host.trim() || !port.trim()) {
      setError("Please enter both Host and Port.");
      return;
    }

    if (!isValidHost(host)) {
      setError("Please enter a valid IP address or domain name.");
      return;
    }

    const portNumber = Number(port);
    if (isNaN(portNumber) || portNumber <= 0 || portNumber > 65535) {
      setError("Please enter a valid port number (1-65535).");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("https://portchecker.io/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          host: host,
          ports: [portNumber],
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        setError(data.msg || "Failed to check port.");
      } else {
        setResult({
          host: data.host,
          port: data.check[0].port,
          status: data.check[0].status ? "Open" : "Closed",
          message: data.msg,
        });
      }
    } catch (err) {
      console.error("Error checking port:", err);
      setError("An error occurred while checking the port. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
      setError("Failed to copy text to clipboard.");
    }
  };

  const clearInputs = () => {
    setHost("");
    setPort("");
    setResult(null);
    setError("");
  };

  const commonPorts = [
    { label: "HTTP (80)", value: 80 },
    { label: "HTTPS (443)", value: 443 },
    { label: "FTP (21)", value: 21 },
    { label: "SSH (22)", value: 22 },
    { label: "Minecraft (25565)", value: 25565 },
  ];

  return (
    <div className="p-4 sm:p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-800">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Custom Port Checker</h2>

      {/* Input Fields */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="Enter Host (e.g., example.com or 192.168.1.1)"
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
        />
        <select
          value={port}
          onChange={(e) => setPort(e.target.value)}
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
        >
          <option value="">Select a common port</option>
          {commonPorts.map((port) => (
            <option key={port.value} value={port.value}>
              {port.label}
            </option>
          ))}
        </select>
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
          className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Checking...
            </>
          ) : (
            "Check Port"
          )}
        </button>
        <button
          onClick={clearInputs}
          className="w-full md:w-auto p-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Clear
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
            <DetailItem label="Message" value={result.message} />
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