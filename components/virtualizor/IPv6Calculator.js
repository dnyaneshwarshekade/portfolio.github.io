import { useState } from "react";
import { Clipboard, Server, Book, ExternalLink } from "lucide-react";

const IPv6Calculator = () => {
  const [ipAddress, setIpAddress] = useState("");
  const [cidr, setCidr] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(null);

  // Show copy feedback message
  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  // Copy result to clipboard
  const copyResult = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      showFeedback("Result copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  // Validate IPv6 Address
  const isValidIPv6 = (ip) => {
    const ipv6Pattern =
      /^(([0-9a-fA-F]{1,4}:){7}([0-9a-fA-F]{1,4})|(([0-9a-fA-F]{1,4}:){1,7}:)|(([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})|(([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2})|(([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3})|(([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4})|(([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5})|([0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6}))|(:((:[0-9a-fA-F]{1,4}){1,7}|:)))$/;
    return ipv6Pattern.test(ip);
  };

  // Convert IPv6 to binary
  const ipv6ToBinary = (ip) => {
    return ip
      .split(":")
      .map((segment) => parseInt(segment || "0", 16).toString(2).padStart(16, "0"))
      .join("");
  };

  // Convert binary to IPv6
  const binaryToIPv6 = (binary) => {
    return binary
      .match(/.{1,16}/g)
      .map((segment) => parseInt(segment, 2).toString(16))
      .join(":")
      .replace(/(^|:)0(:0)*(:|$)/, "::"); // Compress leading zeros
  };

  // CIDR to Subnet Mask (IPv6)
  const cidrToSubnetMask = (cidr) => {
    const mask = Array(8).fill(0);
    let remainingBits = cidr;

    for (let i = 0; i < 8; i++) {
      const bits = Math.min(remainingBits, 16);
      mask[i] = (0xffff << (16 - bits)) & 0xffff;
      remainingBits -= bits;
    }

    return mask.map((segment) => segment.toString(16).padStart(4, "0")).join(":");
  };

  // CIDR to Wildcard Mask (IPv6)
  const cidrToWildcardMask = (cidr) => {
    return cidrToSubnetMask(cidr)
      .split(":")
      .map((segment) => (0xffff - parseInt(segment, 16)).toString(16).padStart(4, "0"))
      .join(":");
  };

  // Get IPv6 Type
  const getIPType = (ip) => {
    if (ip.startsWith("fd")) return "Private (ULA)";
    if (ip.startsWith("fe80")) return "Link-Local";
    if (ip.startsWith("ff")) return "Multicast";
    return "Public";
  };

  // Calculate IPv6 Subnet
  const calculateSubnet = () => {
    if (!isValidIPv6(ipAddress)) {
      setResult("Invalid IPv6 Address");
      return;
    }

    const cidrValue = parseInt(cidr, 10);
    if (isNaN(cidrValue) || cidrValue < 0 || cidrValue > 128) {
      setResult("Invalid CIDR (must be between 0 and 128)");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const ipBinary = ipv6ToBinary(ipAddress);
      const networkBinary = ipBinary.slice(0, cidrValue).padEnd(128, "0");
      const broadcastBinary = ipBinary.slice(0, cidrValue).padEnd(128, "1");

      const networkAddress = binaryToIPv6(networkBinary);
      const broadcastAddress = binaryToIPv6(broadcastBinary);

      const totalAddresses = BigInt(2) ** BigInt(128 - cidrValue);
      const usableAddresses = totalAddresses > 2 ? totalAddresses - BigInt(2) : totalAddresses;

      setResult({
        ipAddress,
        networkAddress,
        broadcastAddress,
        usableIPRange: totalAddresses > 2
          ? `${networkAddress} - ${broadcastAddress}`
          : "Not Applicable",
        totalAddresses: totalAddresses.toString(),
        usableAddresses: usableAddresses.toString(),
        subnetMask: cidrToSubnetMask(cidrValue),
        wildcardMask: cidrToWildcardMask(cidrValue),
        cidrNotation: `/${cidrValue}`,
        ipType: getIPType(ipAddress),
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">IPv6 Calculator</h1>
        </div>
        <a
          href="https://en.wikipedia.org/wiki/Port_scanner"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          <Book className="h-4 w-4" />
          Official Documentation
          <ExternalLink className="h-4 w-4" />
        </a>
      </header>

      {/* Input Section */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* IPv6 Address Input */}
          <div className="space-y-2">
            <label className="text-gray-300 text-sm font-medium">IPv6 Address</label>
            <input
              type="text"
              placeholder="e.g., 2001:db8::ff00:42:8329"
              className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white placeholder-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
            />
          </div>

          {/* CIDR Input */}
          <div className="space-y-2">
            <label className="text-gray-300 text-sm font-medium">CIDR</label>
            <input
              type="number"
              placeholder="e.g., 64"
              className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white placeholder-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              value={cidr}
              onChange={(e) => setCidr(e.target.value)}
              min="0"
              max="128"
            />
          </div>
        </div>

        {/* Calculate Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={calculateSubnet}
            disabled={loading}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all
                      ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"} 
                      text-white shadow-lg hover:shadow-blue-500/20`}
          >
            {loading ? (
              <>
                <span>Calculating...</span>
                <span className="animate-spin">🌀</span>
              </>
            ) : (
              "Calculate"
            )}
          </button>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="bg-gray-800 rounded-xl p-6 mt-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-white">Calculation Result</h3>
            <button
              onClick={copyResult}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Clipboard className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
            {Object.entries(result).map(([key, value]) => (
              <div key={key} className="bg-gray-700 p-3 rounded-lg">
                <span className="font-medium">{key}:</span> {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Copy Feedback */}
      {copyFeedback && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white p-3 rounded-lg shadow-lg">
          {copyFeedback}
        </div>
      )}
    </div>
  );
};

export default IPv6Calculator;