import { useState, useEffect } from "react";
import { Clipboard, ClipboardCheck,Network,Book,ExternalLink } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import the MapComponent to avoid SSR issues
const MapComponent = dynamic(() => import("./MapComponent"), { ssr: false });

const IPLookup = () => {
  const [ipAddress, setIpAddress] = useState("");
  const [ipDetails, setIpDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentIPv4, setCurrentIPv4] = useState("");
  const [currentIPv6, setCurrentIPv6] = useState("");
  const [isLoadingCurrentIp, setIsLoadingCurrentIp] = useState(true);
  const [copied, setCopied] = useState({ ipv4: false, ipv6: false });

  useEffect(() => {
    const fetchCurrentIPs = async () => {
      try {
        const ipv4Response = await fetch("https://api.ipify.org?format=json");
        const ipv4Data = await ipv4Response.json();
        setCurrentIPv4(ipv4Data.ip);

        const ipv6Response = await fetch("https://api64.ipify.org?format=json");
        const ipv6Data = await ipv6Response.json();
        setCurrentIPv6(ipv6Data.ip);
      } catch (err) {
        setError("Failed to fetch current IPs");
      } finally {
        setIsLoadingCurrentIp(false);
      }
    };

    fetchCurrentIPs();
  }, []);

  const fetchIPDetails = async () => {
    const inputIp = ipAddress.trim();
    const isValidIP = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$|^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(inputIp);

    if (!inputIp || !isValidIP) {
      setError("Please enter a valid IPv4 or IPv6 address");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`https://ipapi.co/${inputIp}/json/`);
      const data = await response.json();

      if (data.error) {
        setError(data.reason || "Failed to fetch IP details");
        setIpDetails(null);
      } else {
        setIpDetails(data);
      }
    } catch (err) {
      setError("An error occurred while fetching IP details");
      setIpDetails(null);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (ip, type) => {
    if (!ip) return;
    navigator.clipboard.writeText(ip);
    setCopied({ ...copied, [type]: true });

    setTimeout(() => setCopied({ ...copied, [type]: false }), 2000);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-800">
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Network className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">Virtualizor IP LookUp</h1>
        </div>
        <a
          href="https://en.wikipedia.org/wiki/IP_address"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          <Book className="h-4 w-4" />
          Official Documentation
          <ExternalLink className="h-4 w-4" />
        </a>
      </header>

      {/* Current IP Display */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-800 rounded-lg border border-gray-700">
        <p className="text-xs sm:text-sm text-gray-400">Your Current IP Addresses</p>
        {[{ ip: currentIPv4, type: "ipv4" }, { ip: currentIPv6, type: "ipv6" }].map(({ ip, type }) => (
          <div key={type} className="flex items-center justify-between space-x-2 mt-2">
            {isLoadingCurrentIp ? (
              <div className="w-32 h-5 bg-gray-700 animate-pulse rounded-md"></div>
            ) : (
              <span className="text-sm sm:text-base font-semibold text-gray-200">
                {ip || `No ${type.toUpperCase()} detected`}
              </span>
            )}
            {ip && !isLoadingCurrentIp && (
              <button onClick={() => copyToClipboard(ip, type)} className="p-1 rounded-lg bg-gray-700 hover:bg-gray-600 transition">
                {copied[type] ? <ClipboardCheck size={18} color="green" /> : <Clipboard size={18} />}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Search Input */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
          placeholder="Enter IPv4 or IPv6 Address"
          className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
        />
        <button onClick={fetchIPDetails} disabled={loading} className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-400 text-center mb-4 text-sm sm:text-base">{error}</p>}

      {ipDetails && (
        <div className="space-y-4">
          <h3 className="text-lg md:text-xl font-semibold text-white text-center">IP Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailItem label="IP" value={ipDetails.ip} />
            <DetailItem label="City" value={ipDetails.city} />
            <DetailItem label="Region" value={ipDetails.region} />
            <DetailItem label="Country" value={ipDetails.country_name} />
            <DetailItem label="ISP" value={ipDetails.org} />
            <DetailItem label="ASN" value={ipDetails.asn} />
            <DetailItem label="Reverse DNS" value={ipDetails.reverse} />
            <DetailItem label="Latitude" value={ipDetails.latitude} />
            <DetailItem label="Longitude" value={ipDetails.longitude} />
            <DetailItem label="Timezone" value={ipDetails.timezone} />
            <DetailItem label="Currency" value={ipDetails.currency} />
            <DetailItem label="Country Code" value={ipDetails.country_code} />
          </div>
          <MapComponent
            latitude={ipDetails.latitude}
            longitude={ipDetails.longitude}
            city={ipDetails.city}
            region={ipDetails.region}
            country={ipDetails.country_name}
          />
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

export default IPLookup;