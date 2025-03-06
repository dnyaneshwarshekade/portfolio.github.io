import { useState } from "react";
import { Clipboard,Server,Book,ExternalLink } from "lucide-react";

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

  // **Fix: CIDR to Subnet Mask (IPv6)**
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

  // **Fix: CIDR to Wildcard Mask (IPv6)**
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
    <div className="bg-gray-800 rounded-xl p-4 sm:p-6">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">Ipv6 Calculator</h1>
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
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="e.g., 2001:db8::ff00:42:8329"
          className="bg-gray-700 rounded-lg p-3 text-white"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
        />
        <input
          type="number"
          placeholder="CIDR (e.g., 64)"
          className="bg-gray-700 rounded-lg p-3 text-white"
          value={cidr}
          onChange={(e) => setCidr(e.target.value)}
          min="0"
          max="128"
        />
        <button
          onClick={calculateSubnet}
          disabled={loading}
          className={`bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Calculating..." : "Calculate"}
        </button>
      </div>
      {result && typeof result === "object" && (
        <div className="mt-4 text-green-400">
          <h3 className="text-lg font-semibold mb-2">Calculation Result</h3>
          <pre className="bg-gray-900 p-4 rounded-lg text-sm">{JSON.stringify(result, null, 2)}</pre>
          <button onClick={copyResult} className="mt-2 text-blue-400 hover:underline">
            Copy Result
          </button>
        </div>
      )}
      {copyFeedback && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white p-2 rounded-lg">
          {copyFeedback}
        </div>
      )}
    </div>
  );
};

export default IPv6Calculator;