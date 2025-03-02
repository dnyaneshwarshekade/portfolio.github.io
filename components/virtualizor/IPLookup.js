import { useState, useEffect } from "react";

const IPLookup = () => {
  const [ipAddress, setIpAddress] = useState("");
  const [ipDetails, setIpDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentIp, setCurrentIp] = useState("");
  const [isLoadingCurrentIp, setIsLoadingCurrentIp] = useState(true);

  useEffect(() => {
    const fetchCurrentIP = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        setCurrentIp(data.ip);
      } catch (err) {
        setError("Failed to fetch current IP");
      } finally {
        setIsLoadingCurrentIp(false);
      }
    };
    
    fetchCurrentIP();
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

  return (
    <div className="p-4 sm:p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-800">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">IP Lookup</h2>
      
      {/* Current IP Display */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-800 rounded-lg border border-gray-700">
        <p className="text-xs sm:text-sm text-gray-400">Your Current IP Address</p>
        <p className="text-sm sm:text-base font-semibold text-gray-200 break-words">
          {isLoadingCurrentIp ? "Loading..." : currentIp || "Unable to detect IP"}
        </p>
      </div>

      {/* Search Input */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
          placeholder="Enter IPv4 or IPv6 Address"
          className="w-full p-2 sm:p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none 
                     focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition duration-200 
                     text-sm sm:text-base"
        />
        <button
          onClick={fetchIPDetails}
          disabled={loading}
          className="w-full md:w-auto p-2 sm:p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 disabled:bg-gray-700 
                     text-sm sm:text-base whitespace-nowrap"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-400 text-center mb-4 text-sm sm:text-base">{error}</p>}

      {ipDetails && (
        <div className="space-y-4">
          <h3 className="text-lg md:text-xl font-semibold text-white text-center">IP Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
            <DetailItem label="IP" value={ipDetails.ip} />
            <DetailItem label="IP Version" value={`IPv${ipDetails.version}`} />
            <DetailItem label="City" value={ipDetails.city} />
            <DetailItem label="Region" value={ipDetails.region} />
            <DetailItem label="Country" value={ipDetails.country_name} />
            <DetailItem label="ISP" value={ipDetails.org} />
            <DetailItem label="Timezone" value={ipDetails.timezone} />
            <DetailItem label="Latitude" value={ipDetails.latitude} />
            <DetailItem label="Longitude" value={ipDetails.longitude} />
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="p-2 sm:p-3 bg-gray-800 border border-gray-700 rounded-lg shadow-md transition duration-200 hover:bg-gray-700">
    <p className="text-xs sm:text-sm text-gray-400">{label}</p>
    <p className="text-sm sm:text-base font-semibold text-gray-200 break-words">
      {value || "N/A"}
    </p>
  </div>
);

export default IPLookup;