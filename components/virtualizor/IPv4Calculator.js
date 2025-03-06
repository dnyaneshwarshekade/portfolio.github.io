import { useState } from "react";
import { Clipboard,Server,Book,ExternalLink } from "lucide-react";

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
    <div className="bg-gray-800 rounded-xl p-4 sm:p-6">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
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
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="e.g., 192.168.1.1"
          className="bg-gray-700 rounded-lg p-3 text-white"
          value={ipAddress}
          onChange={(e) => {
            setIpAddress(e.target.value);
            autoDetect(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="CIDR (e.g., 24)"
          className="bg-gray-700 rounded-lg p-3 text-white"
          value={cidr}
          onChange={(e) => setCidr(e.target.value)}
        />
        <input
          type="text"
          placeholder="Subnet Mask"
          className="bg-gray-700 rounded-lg p-3 text-white"
          value={subnetMask}
          readOnly
        />
        <button
          onClick={calculateSubnet}
          disabled={loading}
          className={`bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <span>Calculating...</span>
              <span className="ml-2 animate-spin">🌀</span>
            </div>
          ) : (
            "Calculate"
          )}
        </button>
      </div>
      {result && (
        <div className="mt-4 text-green-400">
          <h3 className="text-lg font-semibold mb-2">Calculation Result</h3>
          <div className="grid grid-cols-2 gap-2">
            <div>IP Address:</div>
            <div>{result.ipAddress}</div>
            <div>Network Address:</div>
            <div>{result.networkAddress}</div>
            <div>Broadcast Address:</div>
            <div>{result.broadcastAddress}</div>
            <div>Usable IP Range:</div>
            <div>{result.usableIPRange}</div>
            <div>Total Hosts:</div>
            <div>{result.totalHosts}</div>
            <div>Usable Hosts:</div>
            <div>{result.usableHosts}</div>
            <div>Subnet Mask:</div>
            <div>{result.subnetMask}</div>
            <div>Wildcard Mask:</div>
            <div>{result.wildcardMask}</div>
            <div>IP Class:</div>
            <div>{result.ipClass}</div>
            <div>CIDR Notation:</div>
            <div>{result.cidrNotation}</div>
            <div>IP Type:</div>
            <div>{result.ipType}</div>
          </div>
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

export default IPv4Calculator;