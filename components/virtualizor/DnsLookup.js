import { useState } from 'react';
import { Clipboard, ClipboardCheck, Book, ExternalLink, Server, Mail, Text, Shield, Link } from 'lucide-react';

export default function DNSLookup() {
  const [domain, setDomain] = useState('');
  const [dnsData, setDnsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null);

  const fetchDNSDetails = async () => {
    if (!domain.trim()) {
      setError('Please enter a valid domain name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.agni-byte.com/dns_lookup.php?domain=${encodeURIComponent(domain)}`
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch DNS data');
      }
      
      const data = await response.json();
      setDnsData(data);
    } catch (err) {
      setError(err.message);
      setDnsData(null);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 sm:p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <Link className="text-blue-400 h-8 w-8" />
          <h1 className="text-2xl font-bold">DNS Lookup Tool</h1>
        </div>
        <a
          href="https://en.wikipedia.org/wiki/Domain_Name_System"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          <Book className="h-4 w-4" />
          DNS Documentation
          <ExternalLink className="h-4 w-4" />
        </a>
      </header>

      {/* Main Content */}
      <div className="p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Search Input */}
        <div className="flex flex-col md:flex-row gap-2 mb-4">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter domain (e.g., example.com)"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
            onKeyPress={(e) => e.key === 'Enter' && fetchDNSDetails()}
          />
          <button 
            onClick={fetchDNSDetails} 
            disabled={loading}
            className="w-full md:w-auto p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {loading ? "Searching..." : "Lookup DNS"}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-3 mb-4 bg-red-800/20 text-red-400 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* DNS Records */}
        {dnsData && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-center">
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
                        copied={copied}
                        copyToClipboard={copyToClipboard}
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
                        copied={copied}
                        copyToClipboard={copyToClipboard}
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
                        copied={copied}
                        copyToClipboard={copyToClipboard}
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
                        copied={copied}
                        copyToClipboard={copyToClipboard}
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
                        copied={copied}
                        copyToClipboard={copyToClipboard}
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
}

// Helper components
function RecordSection({ title, icon, children }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-blue-400">
        {icon}
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function RecordItem({ children }) {
  return (
    <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
      {children}
    </div>
  );
}

function MetaInfo({ ttl, class: className }) {
  return (
    <div className="mt-2 flex gap-4 text-xs text-gray-400">
      <span>TTL: {ttl}</span>
      <span>Class: {className}</span>
    </div>
  );
}

function CopyButton({ text, copied, copyToClipboard }) {
  return (
    <button
      onClick={() => copyToClipboard(text)}
      className="p-1.5 hover:bg-gray-700/50 rounded-md transition-colors"
    >
      {copied === text ? (
        <ClipboardCheck className="h-4 w-4 text-green-400" />
      ) : (
        <Clipboard className="h-4 w-4" />
      )}
    </button>
  );
}