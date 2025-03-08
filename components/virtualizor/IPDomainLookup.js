import { useState, useEffect } from "react";
import { Clipboard, ClipboardCheck, Network, Book, ExternalLink, Server, Mail, Text, Shield, Link, Loader2, Search, Wifi, WifiOff } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import the MapComponent to avoid SSR issues
const MapComponent = dynamic(() => import("./MapComponent"), { ssr: false });

const IPDomainLookup = () => {
  const [input, setInput] = useState("");
  const [ipDetails, setIpDetails] = useState(null);
  const [dnsData, setDnsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentIPv4, setCurrentIPv4] = useState("");
  const [currentIPv6, setCurrentIPv6] = useState("");
  const [isLoadingCurrentIp, setIsLoadingCurrentIp] = useState(true);
  const [copied, setCopied] = useState({ ipv4: false, ipv6: false, domain: false });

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

  const fetchDetails = async () => {
    const inputValue = input.trim();
    if (!inputValue) {
      setError("Please enter a valid IP address or domain");
      return;
    }

    setLoading(true);
    setError("");
    setIpDetails(null);
    setDnsData(null);

    try {
      const isValidIP = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$|^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(inputValue);

      if (isValidIP) {
        const response = await fetch(`https://ipapi.co/${inputValue}/json/`);
        const data = await response.json();

        if (data.error) {
          setError(data.reason || "Failed to fetch IP details");
        } else {
          setIpDetails(data);
        }
      } else {
        const dnsResponse = await fetch(`https://api.agni-byte.com/dns_lookup.php?domain=${encodeURIComponent(inputValue)}`);
        if (!dnsResponse.ok) {
          const errorData = await dnsResponse.json();
          throw new Error(errorData.error || "Failed to fetch DNS data");
        }
        const dnsData = await dnsResponse.json();
        setDnsData(dnsData);

        if (dnsData.addresses?.length > 0) {
          const ipResponse = await fetch(`https://ipapi.co/${dnsData.addresses[0].ip}/json/`);
          const ipData = await ipResponse.json();
          setIpDetails(ipData);
        }
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching details");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, type) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied({ ...copied, [type]: true });

    setTimeout(() => setCopied({ ...copied, [type]: false }), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 sm:p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <Network className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">IP & Domain Lookup</h1>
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

      {/* Main Content */}
      <div className="p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Current IP Display */}
        <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-xs sm:text-sm text-gray-400 mb-2">Your Current IP Addresses</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[{ ip: currentIPv4, type: "ipv4" }, { ip: currentIPv6, type: "ipv6" }].map(({ ip, type }) => (
              <div key={type} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                {isLoadingCurrentIp ? (
                  <div className="w-32 h-5 bg-gray-600 animate-pulse rounded-md"></div>
                ) : (
                  <span className="text-sm sm:text-base font-semibold text-gray-200">
                    {ip || `No ${type.toUpperCase()} detected`}
                  </span>
                )}
                {ip && !isLoadingCurrentIp && (
                  <button
                    onClick={() => copyToClipboard(ip, type)}
                    className="p-1.5 hover:bg-gray-600/50 rounded-md transition-colors"
                  >
                    {copied[type] ? <ClipboardCheck size={18} color="green" /> : <Clipboard size={18} />}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Search Input */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter IP Address i.e 127.0.0.1 or Domain i.e example.com"
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            <button
              onClick={fetchDetails}
              disabled={loading}
              className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
          {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
        </div>

        {/* IP Details */}
        {ipDetails && (
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-4">IP Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
            <div className="mt-6">
              <MapComponent
                latitude={ipDetails.latitude}
                longitude={ipDetails.longitude}
                city={ipDetails.city}
                region={ipDetails.region}
                country={ipDetails.country_name}
              />
            </div>
          </div>
        )}

        {/* DNS Records */}
        {dnsData && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-center mb-6">
              DNS Records for <span className="text-blue-400">{dnsData.domain}</span>
            </h2>

            {/* A Records */}
            {dnsData.addresses?.length > 0 && (
              <RecordSection title="A Records" icon={<Server className="h-5 w-5" />}>
                {dnsData.addresses.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono">{record.ip}</span>
                      <CopyButton
                        text={record.ip}
                        copied={copied.domain}
                        copyToClipboard={() => copyToClipboard(record.ip, "domain")}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </RecordSection>
            )}

            {/* MX Records */}
            {dnsData.mxRecords?.length > 0 && (
              <RecordSection title="MX Records" icon={<Mail className="h-5 w-5" />}>
                {dnsData.mxRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p>Priority: {record.pri}</p>
                        <p className="font-mono">{record.target}</p>
                      </div>
                      <CopyButton
                        text={record.target}
                        copied={copied.domain}
                        copyToClipboard={() => copyToClipboard(record.target, "domain")}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </RecordSection>
            )}

            {/* TXT Records */}
            {dnsData.txtRecords?.length > 0 && (
              <RecordSection title="TXT Records" icon={<Text className="h-5 w-5" />}>
                {dnsData.txtRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-start">
                      <div className="break-all font-mono">
                        {record.entries?.join('\n') || record.txt}
                      </div>
                      <CopyButton
                        text={record.txt}
                        copied={copied.domain}
                        copyToClipboard={() => copyToClipboard(record.txt, "domain")}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </RecordSection>
            )}

            {/* NS Records */}
            {dnsData.nsRecords?.length > 0 && (
              <RecordSection title="NS Records" icon={<Shield className="h-5 w-5" />}>
                {dnsData.nsRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono">{record.target}</span>
                      <CopyButton
                        text={record.target}
                        copied={copied.domain}
                        copyToClipboard={() => copyToClipboard(record.target, "domain")}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </RecordSection>
            )}

            {/* CNAME Records */}
            {dnsData.cnameRecords?.length > 0 && (
              <RecordSection title="CNAME Records" icon={<Link className="h-5 w-5" />}>
                {dnsData.cnameRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono">{record.target}</span>
                      <CopyButton
                        text={record.target}
                        copied={copied.domain}
                        copyToClipboard={() => copyToClipboard(record.target, "domain")}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </RecordSection>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg shadow-md">
    <p className="text-xs text-gray-400">{label}</p>
    <p className="text-sm font-semibold text-gray-200">{value || "N/A"}</p>
  </div>
);

const RecordSection = ({ title, icon, children }) => (
  <div className="space-y-3 mb-6">
    <div className="flex items-center gap-2 text-blue-400">
      {icon}
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    <div className="space-y-2">{children}</div>
  </div>
);

const RecordItem = ({ children }) => (
  <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
    {children}
  </div>
);

const MetaInfo = ({ ttl, class: className }) => (
  <div className="mt-2 flex gap-4 text-xs text-gray-400">
    <span>TTL: {ttl}</span>
    <span>Class: {className}</span>
  </div>
);

const CopyButton = ({ text, copied, copyToClipboard }) => (
  <button
    onClick={() => copyToClipboard(text)}
    className="p-1.5 hover:bg-gray-700/50 rounded-md transition-colors"
  >
    {copied ? (
      <ClipboardCheck className="h-4 w-4 text-green-400" />
    ) : (
      <Clipboard className="h-4 w-4" />
    )}
  </button>
);

export default IPDomainLookup;