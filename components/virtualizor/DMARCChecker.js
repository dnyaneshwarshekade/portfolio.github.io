import { useState } from 'react';

const DMARCChecker = () => {
  const [domain, setDomain] = useState('');
  const [dmarcRecord, setDmarcRecord] = useState(null);
  const [orgDomainRecord, setOrgDomainRecord] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationResults, setValidationResults] = useState([]);

  const fetchDMARCRecord = async (domainToCheck) => {
    try {
      const response = await fetch(`https://dns.google/resolve?name=_dmarc.${domainToCheck}&type=TXT`);
      const data = await response.json();

      // Check if the response contains a DMARC record in the Answer section
      if (data.Answer) {
        const dmarc = data.Answer.find((record) => record.data.startsWith('v=DMARC1'));
        return dmarc ? dmarc.data : null;
      }

      // If no DMARC record is found, return null
      return null;
    } catch (err) {
      throw new Error('Failed to fetch DMARC record.');
    }
  };

  const validateDMARCRecord = (record, isOrgDomain = false) => {
    const results = [];

    // Check if DMARC record is published
    if (record) {
      results.push({ status: 'ok', message: 'DMARC Record Published' });
    } else {
      results.push({ status: 'error', message: 'DMARC Record Unpublished' });
      return results; // Stop further validation if no record is found
    }

    // Check DMARC syntax
    try {
      const tags = record.split(';').map((tag) => tag.trim());
      const tagMap = {};
      tags.forEach((tag) => {
        const [key, value] = tag.split('=');
        if (key && value) tagMap[key] = value;
      });

      // Validate version
      if (tagMap.v !== 'DMARC1') {
        results.push({ status: 'error', message: 'Invalid DMARC version. Must be "v=DMARC1".' });
      } else {
        results.push({ status: 'ok', message: 'DMARC Syntax Check: The record is valid.' });
      }

      // Validate policy
      if (!tagMap.p || !['none', 'quarantine', 'reject'].includes(tagMap.p)) {
        results.push({ status: 'error', message: 'DMARC Policy Not Enabled. Valid policies are "none", "quarantine", or "reject".' });
      } else {
        results.push({ status: 'ok', message: `DMARC Policy: ${tagMap.p}` });
      }

      // Check for SP (Subdomain Policy) tag
      if (isOrgDomain && tagMap.sp) {
        results.push({ status: 'info', message: `SP Tag Found: Inbox receivers will treat mail from subdomains that fail DMARC as "${tagMap.sp}".` });
      } else if (isOrgDomain) {
        results.push({ status: 'error', message: 'SP Tag Not Found: Inbox receivers will treat mail from subdomains that fail DMARC as suspicious.' });
      }

      // Check for external validation (e.g., rua/ruf tags)
      if (tagMap.rua || tagMap.ruf) {
        results.push({ status: 'ok', message: 'DMARC External Validation: All external domains are giving permission to send DMARC reports.' });
      }
    } catch (err) {
      results.push({ status: 'error', message: 'DMARC Syntax Check: The record is invalid.' });
    }

    return results;
  };

  const handleCheckDMARC = async () => {
    if (!domain) {
      setError('Please enter a domain name.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setDmarcRecord(null);
    setOrgDomainRecord(null);
    setValidationResults([]);

    try {
      // Check DMARC record for the entered domain (subdomain or root domain)
      const dmarc = await fetchDMARCRecord(domain);
      if (dmarc) {
        setDmarcRecord(dmarc);
        setValidationResults(validateDMARCRecord(dmarc));
      } else {
        // If no DMARC record is found for the subdomain, check the organization domain
        const orgDomain = domain.split('.').slice(-2).join('.');
        const orgDmarc = await fetchDMARCRecord(orgDomain);

        if (orgDmarc) {
          setOrgDomainRecord(orgDmarc);
          setValidationResults(validateDMARCRecord(orgDmarc, true));
          setError(`No DMARC Record found for sub-domain. Organization Domain of this sub-domain is: ${orgDomain}. Inbox receivers will apply ${orgDomain}'s DMARC record to mail sent from ${domain}.`);
        } else {
          setError('No DMARC Record found for this domain or its organization domain.');
          setValidationResults([{ status: 'error', message: 'DMARC Record Unpublished' }]);
        }
      }
    } catch (err) {
      setError('Failed to fetch DMARC record. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">DMARC Checker</h2>
      <div className="flex flex-col space-y-4">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="Enter domain (e.g., example.com)"
          className="p-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
        <button
          onClick={handleCheckDMARC}
          disabled={isLoading}
          className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Fetching...' : 'Check DMARC Record'}
        </button>
      </div>

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {(dmarcRecord || orgDomainRecord) && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">DMARC Record:</h3>
          <div className="p-2 bg-gray-700 rounded-lg">
            <code className="text-sm break-all">{dmarcRecord || orgDomainRecord}</code>
          </div>
        </div>
      )}

      <h3 className="text-lg font-semibold mt-4 mb-2">Validation Results:</h3>
      <div className="space-y-2">
        {validationResults.map((result, index) => (
          <div
            key={index}
            className={`p-2 rounded-lg ${
              result.status === 'ok'
                ? 'bg-green-800 text-green-200'
                : result.status === 'info'
                ? 'bg-blue-800 text-blue-200'
                : 'bg-red-800 text-red-200'
            }`}
          >
            {result.message}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DMARCChecker;