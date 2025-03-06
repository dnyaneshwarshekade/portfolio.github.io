import { useState } from 'react';
import { Clipboard, ClipboardCheck, Terminal, Server, Key, Lock, ChevronDown } from 'lucide-react';

export default function VirtualizorAPI() {
  const [inputs, setInputs] = useState({
    hostname: '',
    vpsId: '',
    apiKey: '',
    apiPass: '',
    showAdvanced: false
  });
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    setError('');
    setResponse('');

    try {
      const url = `https://${inputs.hostname}:4083/index.php?act=vpsmanage&svs=${inputs.vpsId}&api=json&apikey=${inputs.apiKey}&apipass=${inputs.apiPass}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 bg-gray-800 rounded-lg shadow-xl border border-gray-700">
      <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-2">
        <Terminal size={24} /> VPS Info API Tester
      </h2>
      <p className="text-red-500 border-l-4 border-red-500 pl-2 font-semibold">
        ⚠️ Note – This is under development and not working currently.
      </p>

      <div className="space-y-4">
        {/* Connection Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-gray-300 flex items-center gap-2">
              <Server size={18} /> Hostname
            </label>
            <input
              type="text"
              placeholder="e.g., panel.yourhost.com"
              className="w-full p-3 bg-gray-700 rounded-lg"
              value={inputs.hostname}
              onChange={(e) => setInputs({ ...inputs, hostname: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-gray-300 flex items-center gap-2">
              <Key size={18} /> API Key
            </label>
            <input
              type="password"
              placeholder="Your API Key"
              className="w-full p-3 bg-gray-700 rounded-lg"
              value={inputs.apiKey}
              onChange={(e) => setInputs({ ...inputs, apiKey: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-gray-300 flex items-center gap-2">
              <Lock size={18} /> API Password
            </label>
            <input
              type="password"
              placeholder="Your API Password"
              className="w-full p-3 bg-gray-700 rounded-lg"
              value={inputs.apiPass}
              onChange={(e) => setInputs({ ...inputs, apiPass: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-gray-300">VPS ID</label>
            <input
              type="number"
              placeholder="Enter VPS ID"
              className="w-full p-3 bg-gray-700 rounded-lg"
              value={inputs.vpsId}
              onChange={(e) => setInputs({ ...inputs, vpsId: e.target.value })}
            />
          </div>
        </div>

        {/* Advanced Options */}
        <div className="border-t border-gray-700 pt-4">
          <button
            onClick={() => setInputs({ ...inputs, showAdvanced: !inputs.showAdvanced })}
            className="text-gray-400 hover:text-blue-400 flex items-center gap-2"
          >
            <ChevronDown size={18} className={`transition-transform ${inputs.showAdvanced ? 'rotate-180' : ''}`} />
            Advanced Options
          </button>

          {inputs.showAdvanced && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-gray-300">Custom Port</label>
                <input
                  type="number"
                  placeholder="Default: 4083"
                  className="w-full p-3 bg-gray-700 rounded-lg"
                  value="4083"
                  disabled
                />
              </div>
            </div>
          )}
        </div>

        {/* Response Area */}
        {error && (
          <div className="p-4 bg-red-900/30 text-red-400 rounded-lg">
            Error: {error}
          </div>
        )}

        {response && (
          <div className="relative bg-gray-900 rounded-lg p-4">
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={copyToClipboard}
                className="p-2 hover:bg-gray-800 rounded-lg"
              >
                {copied ? <ClipboardCheck size={18} /> : <Clipboard size={18} />}
              </button>
            </div>
            <pre className="overflow-x-auto text-sm">{response}</pre>
          </div>
        )}

        {/* Test Button */}
        <button
          onClick={testAPI}
          disabled={loading || !inputs.hostname || !inputs.vpsId || !inputs.apiKey || !inputs.apiPass}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Testing API...' : 'Test VPS Info API'}
        </button>
      </div>

      {/* Documentation Section */}
      <div className="mt-8 border-t border-gray-700 pt-6">
        <h3 className="text-lg font-semibold text-blue-400 mb-4">API Documentation</h3>
        <div className="space-y-4 text-gray-300">
          <p><strong>Endpoint:</strong> https://[hostname]:4083/index.php</p>
          <p><strong>Required Parameters:</strong></p>
          <ul className="list-disc pl-6">
            <li><code>act=vpsmanage</code> (Action type)</li>
            <li><code>svs=[VPS_ID]</code> (VPS ID to query)</li>
            <li><code>api=json</code> (Output format)</li>
            <li><code>apikey=[API_KEY]</code></li>
            <li><code>apipass=[API_PASS]</code></li>
          </ul>
        </div>
      </div>
    </div>
  );
}