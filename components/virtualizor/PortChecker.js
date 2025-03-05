import { useState } from "react";
import { Clipboard, ClipboardCheck, Loader2 } from "lucide-react";

function PortChecker() {
  const [ip, setIp] = useState("");
  const [ports, setPorts] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const isValidIp = (ip) => {
    const ipPattern =
      /^(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])(\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])){3}$/;
    return ipPattern.test(ip);
  };

  const checkPorts = async () => {
    if (!ip.trim() || !ports.trim()) {
      setError("Please enter both IP and Ports.");
      return;
    }

    if (!isValidIp(ip)) {
      setError("Please enter a valid IPv4 address.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `https://mardanisportsindia.org/port-checker.php?ip=${ip}&ports=${ports}`
      );
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const data = await response.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      console.error("Error:", err);
      setError("An error occurred. Please try again.");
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
      console.error("Copy error:", err);
      setError("Failed to copy text.");
    }
  };

  // Helper function to check if a port is predefined
  const isPredefinedPort = (port) => {
    const predefinedRanges = [
      { start: 4081, end: 4085 },
      { start: 5900, end: 6000 },
    ];
    return predefinedRanges.some((range) => port >= range.start && port <= range.end);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Input Section */}
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          placeholder="Enter IP (e.g., 95.216.37.244)"
          className="p-3 border-2 border-gray-700 bg-gray-800 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all flex-1"
        />
        <input
          type="text"
          value={ports}
          onChange={(e) => setPorts(e.target.value)}
          placeholder="Enter Ports (comma-separated, e.g., 80,443,8080)"
          className="p-3 border-2 border-gray-700 bg-gray-800 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all flex-1"
        />
        <button
          onClick={checkPorts}
          disabled={loading}
          className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center justify-center transition-all disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="animate-spin h-6 w-6" />
          ) : (
            "Check Ports"
          )}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-red-400 bg-red-900 p-3 rounded-lg text-center">
          {error}
        </p>
      )}

      {/* Result Section */}
      {result && (
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-blue-400">Result</h3>
          <p className="mb-4">IP: {result.ip}</p>
          <div className="space-y-2">
            {Object.entries(result.ports).map(([port, status]) => (
              <p
                key={port}
                className={`flex items-center gap-2 ${
                  isPredefinedPort(port) ? "text-yellow-400" : "text-white"
                }`}
              >
                <span>Port {port}:</span>
                <span
                  className={`font-semibold ${
                    status === "open" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {status.toUpperCase()}
                </span>
                {isPredefinedPort(port) && (
                  <span className="text-sm text-gray-400">(Predefined)</span>
                )}
              </p>
            ))}
          </div>
          <button
            onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
            className="mt-4 bg-gray-700 hover:bg-gray-600 p-2 rounded-lg flex items-center justify-center gap-2 w-full transition-all"
          >
            {copied ? (
              <>
                <ClipboardCheck size={18} color="green" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Clipboard size={18} />
                <span>Copy Result</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default PortChecker;