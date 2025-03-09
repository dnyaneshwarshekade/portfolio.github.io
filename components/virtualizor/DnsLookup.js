import { useState } from 'react';
import { Clipboard, ClipboardCheck, Book, ExternalLink, Server, Mail, Text, Shield, Link, ChevronDown, ChevronUp } from 'lucide-react';

export default function DNSLookup() {
  const [domain, setDomain] = useState('');
  const [dnsData, setDnsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null);
  const [collapsedSections, setCollapsedSections] = useState({});

  // Fetch DNS records for all types
  const fetchDNSDetails = async () => {
    if (!domain.trim()) {
      setError('Please enter a valid domain name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Define all DNS record types to fetch
      const recordTypes = ['A', 'AAAA', 'MX', 'TXT', 'NS', 'CNAME'];
      const responses = await Promise.all(
        recordTypes.map((type) =>
          fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=${type}`)
        )
      );

      // Check if all responses are OK
      const errors = responses.filter((response) => !response.ok);
      if (errors.length > 0) {
        throw new Error('Failed to fetch DNS data for one or more record types');
      }

      // Parse all responses
      const data = await Promise.all(responses.map((response) => response.json()));

      // Transform the data into a consistent format
      const transformedData = transformDNSData(data);
      setDnsData(transformedData);
    } catch (err) {
      setError(err.message);
      setDnsData(null);
    } finally {
      setLoading(false);
    }
  };

  // Transform Google DNS API responses into a consistent format
  const transformDNSData = (data) => {
    const result = {
      domain: domain,
      addresses: [], // A records
      aaaaRecords: [], // AAAA records
      mxRecords: [], // MX records
      txtRecords: [], // TXT records
      nsRecords: [], // NS records
      cnameRecords: [], // CNAME records
    };

    data.forEach((response) => {
      if (!response.Answer) return;

      response.Answer.forEach((record) => {
        switch (record.type) {
          case 1: // A record
            result.addresses.push({
              ip: record.data,
              ttl: record.TTL,
              class: 'IN',
            });
            break;
          case 28: // AAAA record
            result.aaaaRecords.push({
              ip: record.data,
              ttl: record.TTL,
              class: 'IN',
            });
            break;
          case 15: // MX record
            result.mxRecords.push({
              pri: record.data.split(' ')[0], // Priority
              target: record.data.split(' ')[1], // Target
              ttl: record.TTL,
              class: 'IN',
            });
            break;
          case 16: // TXT record
            result.txtRecords.push({
              txt: record.data,
              ttl: record.TTL,
              class: 'IN',
            });
            break;
          case 2: // NS record
            result.nsRecords.push({
              target: record.data,
              ttl: record.TTL,
              class: 'IN',
            });
            break;
          case 5: // CNAME record
            result.cnameRecords.push({
              target: record.data,
              ttl: record.TTL,
              class: 'IN',
            });
            break;
          default:
            break;
        }
      });
    });

    return result;
  };

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  const toggleSection = (title) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-4">
      {/* Sticky Header */}
      <header className="sticky top-0 bg-gray-900 z-10 pb-4">
        <div className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-lg">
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
        </div>

        {/* Search Input */}
        <div className="flex flex-col md:flex-row gap-2 mt-4">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter domain (e.g., example.com)"
            className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400"
            onKeyPress={(e) => e.key === 'Enter' && fetchDNSDetails()}
          />
          <button 
            onClick={fetchDNSDetails} 
            disabled={loading}
            className="w-full md:w-auto p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {loading ? "Searching..." : "Lookup DNS"}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-2 p-2 bg-red-800/20 text-red-400 rounded-lg text-sm">
            {error}
          </div>
        )}
      </header>

      {/* DNS Records */}
      {dnsData && (
        <div className="mt-4 space-y-4">
          <h2 className="text-xl font-bold text-center">
            DNS Records for <span className="text-blue-400">{dnsData.domain}</span>
          </h2>

          {/* A Records */}
          {dnsData.addresses?.length > 0 && (
            <RecordSection
              title="A Records"
              icon={<Server className="h-5 w-5" />}
              isCollapsed={collapsedSections['A Records']}
              toggleSection={() => toggleSection('A Records')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {dnsData.addresses.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm">{record.ip}</span>
                      <CopyButton
                        text={record.ip}
                        copied={copied}
                        copyToClipboard={copyToClipboard}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </div>
            </RecordSection>
          )}

          {/* AAAA Records */}
          {dnsData.aaaaRecords?.length > 0 && (
            <RecordSection
              title="AAAA Records"
              icon={<Server className="h-5 w-5" />}
              isCollapsed={collapsedSections['AAAA Records']}
              toggleSection={() => toggleSection('AAAA Records')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {dnsData.aaaaRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm">{record.ip}</span>
                      <CopyButton
                        text={record.ip}
                        copied={copied}
                        copyToClipboard={copyToClipboard}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </div>
            </RecordSection>
          )}

          {/* MX Records */}
          {dnsData.mxRecords?.length > 0 && (
            <RecordSection
              title="MX Records"
              icon={<Mail className="h-5 w-5" />}
              isCollapsed={collapsedSections['MX Records']}
              toggleSection={() => toggleSection('MX Records')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {dnsData.mxRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm">Priority: {record.pri}</p>
                        <p className="font-mono text-sm">{record.target}</p>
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
              </div>
            </RecordSection>
          )}

          {/* TXT Records */}
          {dnsData.txtRecords?.length > 0 && (
            <RecordSection
              title="TXT Records"
              icon={<Text className="h-5 w-5" />}
              isCollapsed={collapsedSections['TXT Records']}
              toggleSection={() => toggleSection('TXT Records')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {dnsData.txtRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-start">
                      <div className="break-all font-mono text-sm">
                        {record.txt}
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
              </div>
            </RecordSection>
          )}

          {/* NS Records */}
          {dnsData.nsRecords?.length > 0 && (
            <RecordSection
              title="NS Records"
              icon={<Shield className="h-5 w-5" />}
              isCollapsed={collapsedSections['NS Records']}
              toggleSection={() => toggleSection('NS Records')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {dnsData.nsRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm">{record.target}</span>
                      <CopyButton
                        text={record.target}
                        copied={copied}
                        copyToClipboard={copyToClipboard}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </div>
            </RecordSection>
          )}

          {/* CNAME Records */}
          {dnsData.cnameRecords?.length > 0 && (
            <RecordSection
              title="CNAME Records"
              icon={<Link className="h-5 w-5" />}
              isCollapsed={collapsedSections['CNAME Records']}
              toggleSection={() => toggleSection('CNAME Records')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {dnsData.cnameRecords.map((record, i) => (
                  <RecordItem key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm">{record.target}</span>
                      <CopyButton
                        text={record.target}
                        copied={copied}
                        copyToClipboard={copyToClipboard}
                      />
                    </div>
                    <MetaInfo ttl={record.ttl} class={record.class} />
                  </RecordItem>
                ))}
              </div>
            </RecordSection>
          )}
        </div>
      )}
    </div>
  );
}

// Helper components (same as before)
function RecordSection({ title, icon, isCollapsed, toggleSection, children }) {
  return (
    <div className="space-y-2">
      <button
        onClick={toggleSection}
        className="w-full flex items-center justify-between p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center gap-2 text-blue-400">
          {icon}
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        {isCollapsed ? (
          <ChevronDown className="h-5 w-5 text-gray-400" />
        ) : (
          <ChevronUp className="h-5 w-5 text-gray-400" />
        )}
      </button>
      {!isCollapsed && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function RecordItem({ children }) {
  return (
    <div className="p-2 bg-gray-800/50 rounded-lg border border-gray-700">
      {children}
    </div>
  );
}

function MetaInfo({ ttl, class: className }) {
  return (
    <div className="mt-1 flex gap-4 text-xs text-gray-400">
      <span>TTL: {ttl}</span>
      <span>Class: {className}</span>
    </div>
  );
}

function CopyButton({ text, copied, copyToClipboard }) {
  return (
    <button
      onClick={() => copyToClipboard(text)}
      className="p-1 hover:bg-gray-700/50 rounded-md transition-colors"
    >
      {copied === text ? (
        <ClipboardCheck className="h-4 w-4 text-green-400" />
      ) : (
        <Clipboard className="h-4 w-4" />
      )}
    </button>
  );
}