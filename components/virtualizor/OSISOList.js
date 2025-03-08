import { useState } from "react";
import { Search, Terminal, Clipboard, Server, ChevronLeft, ChevronRight, Download } from "lucide-react";
import osData from "./JsonFolder/osList.json"; // Assuming osList.json is in the same format as crons.json

const OSISODownloader = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOS, setSelectedOS] = useState(null);
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [manualURL, setManualURL] = useState("");
  const itemsPerPage = 4;

  // Filter OS based on search term
  const filteredOS = osData.osList.filter(
    (os) =>
      os.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      os.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredOS.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOS = filteredOS.slice(indexOfFirstItem, indexOfLastItem);

  // Show feedback message
  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  // Copy URL to clipboard with wget command
  const copyURL = async () => {
    if (!selectedOS) return;
    const wgetCommand = `wget ${selectedOS.url}`; // Add the wget command
    try {
      await navigator.clipboard.writeText(wgetCommand); // Copy the wget command
      showFeedback("wget command copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    setSelectedOS(null); // Deselect OS when changing pages
  };

  // Generate bash script
  const generateBashScript = () => {
    const url = manualURL || selectedOS?.url || "";
    return `#!/bin/bash

# Set the ISO URL (replace with the actual URL)
ISO_URL="${url}"

# Extract the filename from the URL
ISO_FILE="$(basename "${ISO_URL}")"

# Function to download using wget
download_with_wget() {
    echo "Attempting to download with wget..."
    wget --progress=bar --continue --trust-server-names -O "${ISO_FILE}" "${ISO_URL}" 2>&1 | tee wget.log
}

# Function to download using curl
download_with_curl() {
    echo "wget failed. Trying curl..."
    curl -L -o "${ISO_FILE}" "${ISO_URL}" --retry 3 --retry-delay 5 2>&1 | tee curl.log
}

# Function to verify the download
verify_download() {
    if [ -f "${ISO_FILE}" ]; then
        echo "Download completed successfully: ${ISO_FILE}"
        exit 0
    else
        echo "Download failed."
        exit 1
    fi
}

# Attempt download with wget, if it fails try curl
download_with_wget
if [ ! -f "${ISO_FILE}" ]; then
    download_with_curl
fi

# Final verification
verify_download`;
  };

  // Download bash script
  const downloadBashScript = () => {
    const script = generateBashScript();
    const blob = new Blob([script], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "download_iso.sh";
    link.click();
    URL.revokeObjectURL(url);
  };

  // Direct ISO download
  const downloadISO = () => {
    const url = manualURL || selectedOS?.url || "";
    if (!url) {
      showFeedback("No URL provided!");
      return;
    }
    const link = document.createElement("a");
    link.href = url;
    link.download = url.split("/").pop() || "download.iso";
    link.click();
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-900 text-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto flex flex-col h-full">
        {/* Header */}
        <header className="flex items-center gap-4 mb-4">
          <Server className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl md:text-3xl font-bold">OS ISO Downloader</h1>
        </header>

        {/* Search Input */}
        <div className="mb-4">
          <div className="flex items-center bg-gray-800 rounded-lg px-4 py-3">
            <Search className="text-gray-400 h-5 w-5 mr-3" />
            <input
              type="text"
              placeholder="Search OS (e.g., Ubuntu, Windows)"
              className="w-full bg-transparent outline-none text-gray-100 placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // Reset to first page when searching
              }}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow flex flex-col md:flex-row gap-6">
          {/* Left Panel - List of OS */}
          <div className="flex-1 flex flex-col min-h-0 overflow-auto">
            <div className="overflow-auto flex-1 pr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentOS.map((os) => (
                  <div
                    key={os.name}
                    onClick={() => {
                      setSelectedOS(os);
                      setManualURL(os.url); // Auto-fill the URL in the input box
                    }}
                    className={`group p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden ${
                      selectedOS?.name === os.name
                        ? "border-blue-500 bg-blue-900/20"
                        : "border-gray-700 hover:border-blue-400 hover:bg-gray-800"
                    }`}
                  >
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <Terminal className="h-5 w-5 text-blue-400" />
                        <h3 className="font-semibold text-lg">{os.name}</h3>
                      </div>
                      <p className="text-sm text-gray-400">{os.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs px-2 py-1 bg-gray-700 rounded-md">
                          {os.type}
                        </span>
                        <span className="text-xs px-2 py-1 bg-gray-700 rounded-md">
                          {os.version}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-4 px-2 py-3 bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-400">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredOS.length)} of {filteredOS.length} OS
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:hover:bg-gray-700 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <span className="px-3 py-1 bg-gray-700 rounded-lg">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:hover:bg-gray-700 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Terminal UI */}
          <div className="w-full md:w-1/3 bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col min-h-0 max-h-[60vh] md:max-h-full overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Terminal</h3>
              </div>
              <button
                onClick={copyURL}
                className="text-gray-400 hover:text-blue-400 transition-colors"
                disabled={!selectedOS}
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>

            {/* Terminal Output */}
            <div className="flex-grow bg-gray-900/50 p-4 rounded-lg overflow-auto">
              {selectedOS ? (
                <code className="text-green-400 font-mono text-sm break-all">
                  wget {selectedOS.url}
                </code>
              ) : (
                <p className="text-gray-400">Select an OS to view its URL</p>
              )}
            </div>

            {/* Bash Script Section */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Bash Script</h3>
              <textarea
                value={generateBashScript()}
                readOnly
                className="w-full bg-gray-900/50 p-3 rounded-lg text-green-400 font-mono text-sm mb-4 overflow-auto"
                rows={6}
              />
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Enter URL manually"
                  className="w-full bg-gray-900/50 p-2 rounded-lg text-white"
                  value={manualURL}
                  onChange={(e) => setManualURL(e.target.value)}
                />
                <button
                  onClick={downloadBashScript}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  <Download className="h-5 w-5" />
                  Download Script
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Direct ISO Download Card */}
        <div className="mt-6">
          <div className="bg-gray-700 p-4 rounded-lg">
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-green-400">
              <Download className="h-4 w-4" />
              Download ISO Directly
            </h4>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Enter URL manually"
                className="w-full bg-gray-800 p-2 rounded-lg text-white"
                value={manualURL}
                onChange={(e) => setManualURL(e.target.value)}
              />
              <button
                onClick={downloadISO}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
              >
                <Download className="h-5 w-5" />
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Copy Feedback */}
        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default OSISODownloader;