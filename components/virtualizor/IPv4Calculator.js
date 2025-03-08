import { useState } from "react";
import { Clipboard, Server, Book, ExternalLink } from "lucide-react";

const IPv4Calculator = () => {
  const [ipAddress, setIpAddress] = useState("");
  const [cidr, setCidr] = useState("");
  const [subnetMask, setSubnetMask] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(null);

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyResult = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      showFeedback("Result copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  const isValidIPv4 = (ip) => {
    const ipv4Pattern = /^(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])$/;
    return ipv4Pattern.test(ip);
  };

  const autoDetect = (ip) => {
    if (!isValidIPv4(ip)) {
      setCidr("");
      setSubnetMask("");
      return;
    }
    const firstOctet = parseInt(ip.split(".")[0]);
    if (firstOctet >= 1 && firstOctet <= 126) {
      setCidr("8");
      setSubnetMask("255.0.0.0");
    } else if (firstOctet >= 128 && firstOctet <= 191) {
      setCidr("16");
      setSubnetMask("255.255.0.0");
    } else if (firstOctet >= 192 && firstOctet <= 223) {
      setCidr("24");
      setSubnetMask("255.255.255.0");
    }
  };

  const calculateSubnet = () => {
    if (!isValidIPv4(ipAddress)) {
      setResult("Invalid IPv4 Address");
      return;
    }

    const cidrValue = parseInt(cidr, 10);
    if (isNaN(cidrValue) || cidrValue < 0 || cidrValue > 32) {
      setResult("Invalid CIDR (must be between 0 and 32)");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const ipBinary = ipAddress
        .split(".")
        .map((octet) => parseInt(octet, 10).toString(2).padStart(8, "0"))
        .join("");

      const networkAddress = binaryToDecimal(calculateNetworkAddress(ipBinary, cidrValue));
      const broadcastAddress = binaryToDecimal(calculateBroadcastAddress(ipBinary, cidrValue));

      const totalHosts = Math.pow(2, 32 - cidrValue);
      const usableHosts = totalHosts - 2;

      setResult({
        ipAddress,
        networkAddress,
        broadcastAddress,
        usableIPRange:
          usableHosts > 0
            ? `${networkAddress.replace(/\.0$/, ".1")} - ${broadcastAddress.replace(
                /\.255$/,
                ".254"
              )}`
            : "NA",
        totalHosts,
        usableHosts: Math.max(usableHosts, 0),
        subnetMask: cidrToSubnetMask(cidrValue),
        wildcardMask: cidrToWildcardMask(cidrValue),
        binarySubnetMask: cidrToBinarySubnetMask(cidrValue),
        ipClass: getIPClass(ipAddress),
        cidrNotation: `/${cidrValue}`,
        ipType: getIPType(ipAddress),
      });
      setLoading(false);
    }, 1000);
  };

  const calculateNetworkAddress = (ipBinary, cidrValue) => {
    return ipBinary.slice(0, cidrValue).padEnd(32, "0");
  };

  const calculateBroadcastAddress = (ipBinary, cidrValue) => {
    return ipBinary.slice(0, cidrValue).padEnd(32, "1");
  };

  const binaryToDecimal = (binary) => {
    return binary.match(/.{8}/g).map((octet) => parseInt(octet, 2)).join(".");
  };

  const cidrToSubnetMask = (cidr) => {
    const mask = [];
    for (let i = 0; i < 4; i++) {
      const bits = Math.min(cidr, 8);
      mask.push(256 - Math.pow(2, 8 - bits));
      cidr -= bits;
    }
    return mask.join(".");
  };

  const cidrToWildcardMask = (cidr) => {
    return cidrToSubnetMask(cidr)
      .split(".")
      .map((octet) => 255 - parseInt(octet))
      .join(".");
  };

  const cidrToBinarySubnetMask = (cidr) => {
    return "1".repeat(cidr).padEnd(32, "0").match(/.{8}/g).join(".");
  };

  const getIPClass = (ip) => {
    const firstOctet = parseInt(ip.split(".")[0], 10);
    if (firstOctet >= 1 && firstOctet <= 126) return "A";
    if (firstOctet >= 128 && firstOctet <= 191) return "B";
    if (firstOctet >= 192 && firstOctet <= 223) return "C";
    return "Unknown";
  };

  const getIPType = (ip) => {
    const firstOctet = parseInt(ip.split(".")[0]);
    if (firstOctet === 10) return "Private";
    if (firstOctet === 172 && parseInt(ip.split(".")[1]) >= 16) return "Private";
    if (firstOctet === 192 && ip.startsWith("192.168")) return "Private";
    if (firstOctet === 127) return "Loopback";
    if (firstOctet === 169 && ip.startsWith("169.254")) return "APIPA";
    return "Public";
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">IPv4 Calculator</h1>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* IP Address Input */}
          <div className="space-y-2">
            <label className="text-gray-300 text-sm font-medium">IP Address</label>
            <input
              type="text"
              placeholder="e.g., 192.168.1.1"
              className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white placeholder-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              value={ipAddress}
              onChange={(e) => {
                setIpAddress(e.target.value);
                autoDetect(e.target.value);
              }}
            />
          </div>

          {/* CIDR Input */}
          <div className="space-y-2">
            <label className="text-gray-300 text-sm font-medium">CIDR</label>
            <input
              type="text"
              placeholder="e.g., 24"
              className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white placeholder-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              value={cidr}
              onChange={(e) => setCidr(e.target.value)}
            />
          </div>

          {/* Subnet Mask Input */}
          <div className="space-y-2">
            <label className="text-gray-300 text-sm font-medium">Subnet Mask</label>
            <input
              type="text"
              placeholder="Auto-detected"
              className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white placeholder-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              value={subnetMask}
              readOnly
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

export default IPv4Calculator;