import { useState } from "react";
import { Clipboard, ClipboardCheck, Loader2, Search, ChevronDown, Server, Wifi, WifiOff, Book, ExternalLink, Info } from "lucide-react";

function PortChecker() {
  const [input, setInput] = useState(""); // Combined input for IP or domain
  const [ports, setPorts] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOption, setSelectedOption] = useState("custom");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  function range(start, end) {
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  const portOptions = {
    custom: { label: "Select Predefined ports ↓", ports: [], description: "Virtualizor Panel/Server Port Range" },
    virtualizor: { label: "Virtualizor Ports", ports: [...range(4081, 4085)] },
    Webuzo: { label: "Webuzo Ports", ports: [2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010] },
    email: { label: "Email Ports", ports: [25, 465, 587, 993, 995, 143, 110] },
    important: { label: "Important Ports", ports: [80, 443, 22, 21, 53, 3306, 8080] },
    cPanel: { label: "cPanel Ports", ports: [2082, 2083, 2086, 2087, 2095, 2096] },
    WHM: { label: "WHM Ports", ports: [2086, 2087] },
    VNC: { label: "VNC Ports", ports: [...range(5900, 6000)] },
    SSL: { label: "Default SSL Ports", ports: [443, 8443] },
  };

  const preprocessInput = (input) => {
    let cleanedInput = input.replace(/https?:\/\//, "");
    const parts = cleanedInput.split(":");

    if (parts.length >= 2) {
      const ipOrDomainPart = parts[0].trim();
      const portPart = parts.slice(1).join(":").trim();
      const extractedPorts = portPart.match(/\d+/g) || [];
      setInput(ipOrDomainPart);
      setPorts(extractedPorts.join(","));
    } else {
      setInput(cleanedInput.trim());
      setPorts("");
    }
  };

  const resolveDomainToIP = async (domain) => {
    try {
      const response = await fetch(
        `https://api.agni-byte.com/dns_lookup.php?domain=${encodeURIComponent(domain)}`
      );
      if (!response.ok) throw new Error("Failed to resolve domain");
      const data = await response.json();
      if (data.addresses?.length > 0) {
        return data.addresses[0].ip; // Use the first IP address
      } else {
        throw new Error("No IP address found for the domain");
      }
    } catch (err) {
      throw new Error("Domain resolution failed");
    }
  };

  const checkPorts = async () => {
    if (!input.trim()) {
      setError("Please enter an IP address or domain.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Check if the input is a domain or IP
      const isDomain = /[a-zA-Z]/.test(input); // Simple check for letters
      const ipToCheck = isDomain ? await resolveDomainToIP(input) : input;

      const userPorts = ports.split(",")
        .map((port) => parseInt(port.trim()))
        .filter((port) => !isNaN(port));
      const predefinedPorts = portOptions[selectedOption]?.ports || [];
      const allPorts = [...new Set([...userPorts, ...predefinedPorts])];

      if (allPorts.length === 0) {
        setError("Please enter ports to check.");
        setLoading(false);
        return;
      }

      const portResponse = await fetch(
        `https://api.agni-byte.com/port-checker.php?ip=${ipToCheck}&ports=${allPorts.join(",")}`
      );
      if (!portResponse.ok) throw new Error(`HTTP Error: ${portResponse.status}`);
      const portData = await portResponse.json();

      if (portData.error) {
        setError(portData.error);
      } else {
        setResult({ ...portData, userPorts, domain: isDomain ? input : null, ip: ipToCheck });
      }
    } catch (err) {
      console.error("Port check error:", err);
      setError("Failed to check ports. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text); // Store copied text instead of a boolean
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy error:", err);
      setError("Failed to copy text.");
    }
  };

  const selectedLabel = portOptions[selectedOption]?.label || "Custom Ports";

  // Filter and sort ports: search query matches first, then open ports
  const filteredPorts = result
    ? Object.entries(result.ports)
      .filter(([port]) => port.toString().includes(searchQuery))
      .sort(([portA, statusA], [portB, statusB]) => {
        const isSearchMatchA = portA.includes(searchQuery);
        const isSearchMatchB = portB.includes(searchQuery);

        if (isSearchMatchA && !isSearchMatchB) return -1;
        if (!isSearchMatchA && isSearchMatchB) return 1;
        return statusA === "open" ? -1 : 1;
      })
    : [];

  return (
    <div className="flex flex-col gap-4 p-4 bg-gray-900 min-h-screen">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl gap-4">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">Virtualizor Port Checker</h1>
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

      {/* Main Input Card */}
      <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          {/* IP Address / Domain Input */}
          <div className="flex-1 space-y-2 relative group">
            <label className="text-gray-300 text-sm font-medium flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              IP Address or Domain

              {/* Info Icon with Tooltip */}
              <div className="relative flex items-center">
                <button className="text-gray-400 hover:text-blue-400 transition-all focus:outline-none relative">
                  <Info className="w-4 h-4" />

                  {/* Tooltip (Above the icon) */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 
                        w-64 p-2 text-xs text-white bg-gray-700 border border-gray-600 
                        rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity 
                        z-50 text-center">
                    You can enter an IP or domain with a port, e.g.,
                    <span className="text-blue-400 font-semibold"> https://192.168.1.1:8080</span>.
                    It will be automatically split and remove unwanted part.
                  </div>
                </button>
              </div>
            </label>

            <div className="relative">
              <input
                value={input}
                onChange={(e) => preprocessInput(e.target.value)}
                placeholder="192.168.1.1 or example.com"
                className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-white placeholder-gray-400
               focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
              {input && (
                <button
                  onClick={() => setInput("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Ports Input */}
          <div className="flex-1 space-y-2">
            <label className="text-gray-300 text-sm font-medium flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M5 5h14l-1.5 6h-11z" />
                <path d="M12 16v3" />
                <path d="M5 5l-.5 3" />
                <path d="M18 5l.5 3" />
                <path d="M10 8h4" />
              </svg>
              Ports
            </label>
            <div className="relative">
              <input
                value={ports}
                onChange={(e) => setPorts(e.target.value)}
                placeholder="80, 443, 8080..."
                maxLength={9}
                className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-white placeholder-gray-400
               focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
              {ports && (
                <button
                  onClick={() => setPorts('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Presets Dropdown */}
          <div className="flex-1 space-y-2">
            <label className="text-gray-300 text-sm font-medium">Preset Configurations</label>
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between bg-gray-700 border-2 border-gray-600 rounded-lg p-2
                         text-white hover:border-blue-500 transition-all"
              >
                {selectedLabel}
                <ChevronDown className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute w-full mt-2 bg-gray-700 border border-gray-600 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                  {Object.entries(portOptions).map(([key, { label }]) => (
                    <div
                      key={key}
                      onClick={() => {
                        setSelectedOption(key);
                        setIsDropdownOpen(false);
                      }}
                      className="p-2 hover:bg-gray-600 cursor-pointer transition-colors text-sm"
                    >
                      {label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search Button */}
          <div className="flex-1 space-y-2">
            <button
              onClick={checkPorts}
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                        ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"} 
                        text-white shadow-lg hover:shadow-blue-500/20`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5" />
                  Scanning...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Check Ports
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                Scan Results
                <span className="text-sm bg-red-500/20 text-red-400 px-2 py-1 rounded-full flex items-center gap-2">
                  {result.domain ? `${result.domain} (${result.ip})` : result.ip}
                  <button
                    onClick={() => copyToClipboard(result.ip)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === result.ip ? (
                      <ClipboardCheck className="w-4 h-4 text-green-400" />
                    ) : (
                      <Clipboard className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </span>
              </h3>
              <p className="text-gray-400 text-sm">
                {Object.values(result.ports).filter(status => status === "open").length} open ports found
              </p>
            </div>

            {/* Search */}
            <div className="w-full md:w-64 relative">
              <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Filter ports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm
                         text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
          </div>

          {/* Port Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPorts.map(([port, status]) => (
              <div
                key={port}
                className={`p-4 rounded-lg border-2 transition-all ${status === "open"
                  ? "border-green-500/30 bg-green-500/10 hover:border-green-500/50"
                  : "border-red-500/30 bg-red-500/10 hover:border-red-500/50"
                  }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-300">Port {port}</p>
                    <p className={`text-sm font-semibold ${status === "open" ? "text-green-400" : "text-red-400"
                      }`}>
                      {status.toUpperCase()}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(port)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === port ? (
                      <ClipboardCheck className="w-4 h-4 text-green-400" />
                    ) : (
                      <Clipboard className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <div className="mt-2">
                  <p className="text-xs text-gray-400">
                    {status === "open" ? "Publicly accessible" : "Not reachable"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-lg flex items-center gap-3">
          <WifiOff className="w-5 h-5 text-red-400" />
          <div>
            <p className="text-red-400 font-medium">Human Error</p>
            <p className="text-red-400/80 text-sm">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default PortChecker;