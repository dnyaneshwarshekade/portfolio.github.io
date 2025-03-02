import { useState } from "react";

const IPLookup = () => {
  const [ipAddress, setIpAddress] = useState("");
  const [ipDetails, setIpDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchIPDetails = async () => {
    if (!ipAddress) {
      setError("Please enter a valid IP address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`https://ipapi.co/${ipAddress}/json/`);
      const data = await response.json();

      if (data.error) {
        setError(data.reason || "Failed to fetch IP details.");
        setIpDetails(null);
      } else {
        setIpDetails(data);
      }
    } catch (err) {
      setError("An error occurred while fetching IP details.");
      setIpDetails(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-900 text-gray-200 rounded-xl shadow-lg max-w-lg mx-auto border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-4 text-center">IP Lookup</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
          placeholder="Enter IP Address"
          className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition duration-200"
        />
        <button
          onClick={fetchIPDetails}
          disabled={loading}
          className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 disabled:bg-gray-700"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-400 text-center mb-4">{error}</p>}

      {ipDetails && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white text-center">IP Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DetailItem label="IP" value={ipDetails.ip} />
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
  <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg shadow-md transition duration-200 hover:bg-gray-700">
    <p className="text-sm text-gray-400">{label}</p>
    <p className="text-md font-semibold text-gray-200">{value || "N/A"}</p>
  </div>
);

export default IPLookup;