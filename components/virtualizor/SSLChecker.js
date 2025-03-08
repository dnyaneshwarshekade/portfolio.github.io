import React, { useState } from "react";
import { Clipboard, ClipboardCheck, Loader2, Search, Server, ExternalLink, Info } from "lucide-react";

function SSLChecker() {
  const [domain, setDomain] = useState("");
  const [sslDetails, setSslDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const isValidDomain = (domain) => {
    const regex = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
    return regex.test(domain);
  };

  const checkSSL = async () => {
    if (!domain.trim()) {
      setError("Please enter a domain.");
      return;
    }

    if (!isValidDomain(domain)) {
      setError("Please enter a valid domain.");
      return;
    }

    setLoading(true);
    setError("");
    setSslDetails(null);

    try {
      const response = await fetch(`https://api.agni-byte.com/ssl.php?host=${domain}`);
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const data = await response.json();
      setSslDetails(data);
    } catch (err) {
      console.error("Error fetching SSL details:", err);
      setError(`Failed to fetch SSL details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy error:", err);
      setError("Failed to copy text.");
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-gray-900 min-h-screen">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl gap-4">
        <div className="flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">SSL Checker</h1>
        </div>
        <a
          href="https://en.wikipedia.org/wiki/SSL/TLS"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          <ExternalLink className="h-4 w-4" />
          Official Documentation
        </a>
      </header>

      {/* Main Input Card */}
      <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          {/* Domain Input */}
          <div className="flex-1 space-y-2 relative group">
            <label className="text-gray-300 text-sm font-medium flex items-center gap-2">
              <Search className="w-4 h-4" />
              Domain
              {/* Info Icon with Tooltip */}
              <div className="relative flex items-center">
                <button className="text-gray-400 hover:text-blue-400 transition-all focus:outline-none relative">
                  <Info className="w-4 h-4" />
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 
                        w-64 p-2 text-xs text-white bg-gray-700 border border-gray-600 
                        rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity 
                        z-50 text-center">
                    Enter a domain (e.g., <span className="text-green-400 font-semibold">example.com</span>) to check its SSL certificate details.
                  </div>
                </button>
              </div>
            </label>

            <div className="relative">
              <input
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="example.com"
                className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-white placeholder-gray-400
               focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
              {domain && (
                <button
                  onClick={() => setDomain("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Check SSL Button */}
          <div className="flex-1 space-y-2">
            <button
              onClick={checkSSL}
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                        ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"} 
                        text-white shadow-lg hover:shadow-blue-500/20`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5" />
                  Checking...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Check SSL
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {sslDetails && (
        <div className="bg-gray-800 rounded-xl p-4 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                SSL Details
                <span className="text-sm bg-green-500/20 text-green-400 px-2 py-1 rounded-full flex items-center gap-2">
                  {domain}
                  <button
                    onClick={() => copyToClipboard(domain)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === domain ? (
                      <ClipboardCheck className="w-4 h-4 text-green-400" />
                    ) : (
                      <Clipboard className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </span>
              </h3>
              <p className="text-gray-400 text-sm">
                Status:{" "}
                <span className="text-green-400">{sslDetails.status}</span>
              </p>
              {sslDetails.statusMessage && (
                <p className="text-gray-400 text-sm">
                  Message:{" "}
                  <span className="text-green-400">{sslDetails.statusMessage}</span>
                </p>
              )}
            </div>
          </div>

          {/* Certificate Details */}
          {sslDetails.certificate && (
            <div className="mt-4">
              <h4 className="text-lg font-semibold text-white">Certificate Details</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Common Name</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.commonName || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Organization</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.organization || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Issuer</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.issuer || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Valid From</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.validFrom || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Valid To</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.validTo || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Key Size</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.keySize || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">Signature Algorithm</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.signatureAlgorithm || "N/A"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">HSTS</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.hsts ? "Enabled" : "Disabled"}
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                  <p className="text-sm font-medium text-gray-300">OCSP Stapling</p>
                  <p className="text-sm font-semibold text-gray-400">
                    {sslDetails.certificate.ocspStapling ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Certificate Chain */}
          {sslDetails.certificate && sslDetails.certificate.certificateChain && (
            <div className="mt-4">
              <h4 className="text-lg font-semibold text-white">Certificate Chain</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {sslDetails.certificate.certificateChain.map((chain, index) => (
                  <div key={index} className="p-4 rounded-lg border-2 border-gray-600/30 bg-gray-700/10">
                    <p className="text-sm font-medium text-gray-300">Common Name</p>
                    <p className="text-sm font-semibold text-gray-400">
                      {chain.commonName || "N/A"}
                    </p>
                    <p className="text-sm font-medium text-gray-300">Issuer</p>
                    <p className="text-sm font-semibold text-gray-400">
                      {chain.issuer || "N/A"}
                    </p>
                    <p className="text-sm font-medium text-gray-300">Valid From</p>
                    <p className="text-sm font-semibold text-gray-400">
                      {chain.validFrom || "N/A"}
                    </p>
                    <p className="text-sm font-medium text-gray-300">Valid To</p>
                    <p className="text-sm font-semibold text-gray-400">
                      {chain.validTo || "N/A"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-lg flex items-center gap-3">
          <Info className="w-5 h-5 text-red-400" />
          <div>
            <p className="text-red-400 font-medium">Error</p>
            <p className="text-red-400/80 text-sm">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default SSLChecker;