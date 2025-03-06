import { useState } from 'react';
import { Clipboard, Terminal, Server, Mail, Key, DownloadCloud, Box, Cpu, Eye, EyeOff,Network,Book,ExternalLink } from 'lucide-react';

const VirtualizorCommandGenerator = () => {
  // Keep all existing state and logic exactly the same
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [kernel, setKernel] = useState('kvm');
  const [noos, setNoos] = useState(false);
  const [beta, setBeta] = useState(false);
  const [nestedVirt, setNestedVirt] = useState(false);
  const [lvg, setLvg] = useState('');
  const [interfaceName, setInterfaceName] = useState('');
  const [license, setLicense] = useState('');
  const [mirrorUrl, setMirrorUrl] = useState('');
  const [repoSize, setRepoSize] = useState('');
  const [virtmediaVG, setVirtmediaVG] = useState('');
  const [generatedCommand, setGeneratedCommand] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [showLicense, setShowLicense] = useState(false);

  // Preserve original generateCommand logic without modifications
  const generateCommand = () => {
    if (!email) {
      setEmailError('Email is required!');
      return '';
    }
    setEmailError('');

    let command = 'wget -N http://files.virtualizor.com/install.sh && chmod 0755 install.sh && ./install.sh';
    command += ` email=${email}`;
    command += ` kernel=${kernel}`;
    if (noos) command += ' noos=true';
    if (beta) command += ' beta=true';
    if (nestedVirt && kernel === 'kvm') command += ' nested_virt=1';
    if (lvg) command += ` lvg=${lvg}`;
    if (interfaceName) command += ` interface=${interfaceName}`;
    if (license) command += ` license=${license}`;
    if (mirrorUrl) command += ` mirror_url=${mirrorUrl}`;
    if (repoSize && (kernel === 'xcp' || kernel === 'xenserver')) command += ` repo_size=${repoSize}`;
    if (virtmediaVG && kernel === 'xcp') command += ` virtmedia_VG=${virtmediaVG}`;

    return command;
  };

  // Keep original handleGenerateCommand logic
  const handleGenerateCommand = () => {
    const command = generateCommand();
    if (command) {
      setGeneratedCommand(command);
    }
  };

  // Keep original copy logic with added feedback
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedCommand);
      setCopyFeedback('Command copied to clipboard!');
      setTimeout(() => setCopyFeedback(null), 2000);
    } catch (err) {
      setCopyFeedback('Failed to copy!');
      setTimeout(() => setCopyFeedback(null), 2000);
    }
  };

  // New UI implementation with original logic intact
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
      <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
          <div className="flex items-center gap-3">
            <Network className="text-blue-400 h-8 w-8" />
            <h1 className="text-2xl font-bold">Virtualizor Network Config Generator</h1>
          </div>
          <a 
            href="https://www.virtualizor.com/docs/install/" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
          >
            <Book className="h-4 w-4" />
            Official Documentation
            <ExternalLink className="h-4 w-4" />
          </a>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Configuration Form */}
          <div className="bg-gray-800 p-6 rounded-xl space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                placeholder="admin@example.com"
              />
              {emailError && <p className="text-red-400 text-sm mt-1">{emailError}</p>}
            </div>

            {/* Kernel Selection */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Cpu className="h-4 w-4 text-blue-400" />
                Virtualization Platform
              </label>
              <select
                value={kernel}
                onChange={(e) => setKernel(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
              >
                <option value="kvm">KVM</option>
                <option value="xen">Xen</option>
                <option value="xcp">XenServer / XCP-ng</option>
                <option value="lxc">LXC</option>
                <option value="openvz7">OpenVZ</option>
                <option value="proxmox">Proxmox</option>
              </select>
            </div>

            {/* Checkbox Options */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={noos}
                  onChange={(e) => setNoos(e.target.checked)}
                  className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
                />
                <label className="text-sm">Skip OS Template Download (noos)</label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={beta}
                  onChange={(e) => setBeta(e.target.checked)}
                  className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
                />
                <label className="text-sm">Use Beta Version (beta)</label>
              </div>

              {/* { {kernel === 'kvm' && (
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={nestedVirt}
                    onChange={(e) => setNestedVirt(e.target.checked)}
                    className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
                  />
                  { <label className="text-sm">Enable Nested Virtualization</label> }
                </div>
              )}  */}
            </div>

            {/* Additional Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">License Key</label>
                <div className="relative">
                  <input
                    type={showLicense ? "text" : "password"}
                    value={license}
                    onChange={(e) => setLicense(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm pr-10"
                    placeholder="Enter license key"
                  />
                  <button
                    onClick={() => setShowLicense(!showLicense)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-blue-400"
                  >
                    {showLicense ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="relative w-full max-w-lg mx-auto">
  <label className="block text-sm font-medium mb-2 text-white">
    Mirror URL
  </label>

  <div className="relative group flex items-center">
    <input
      type="text"
      value={mirrorUrl}
      onChange={(e) => setMirrorUrl(e.target.value)}
      className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm text-white placeholder-gray-400 
        focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
      placeholder="s0.softaculous.com"
    />

    {/* Tooltip - Appears on hover/focus */}
    <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 w-72 sm:w-80 bg-black text-green-400 font-mono text-xs p-4 rounded-lg 
      shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 scale-95 group-hover:scale-100 z-10 
      border border-green-500">
      
      {/* Tooltip Arrow */}
      <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-4 h-4 bg-black border-t border-r border-green-500 rotate-45"></div>

      <span className="block text-green-300 font-bold mb-2">$ Available Virtualizor Mirrors:</span>
      <pre className="whitespace-pre-wrap text-green-400 leading-relaxed">
        s0 - NY, USA{'\n'}
        s1 - Montreal, Canada{'\n'}
        s2 - Germany{'\n'}
        s3 - Germany{'\n'}
        s4 - Germany{'\n'}
        s5 - Germany{'\n'}
        s7 - Montreal, Canada{'\n'}
        s8 - Singapore
      </pre>
    </div>
  </div>
</div>

              {(kernel === 'xcp' || kernel === 'xenserver') && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Repository Size</label>
                    <input
                      type="text"
                      value={repoSize}
                      onChange={(e) => setRepoSize(e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                      placeholder="100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Virtual Media Volume Group</label>
                    <input
                      type="text"
                      value={virtmediaVG}
                      onChange={(e) => setVirtmediaVG(e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                      placeholder="Enter VG name"
                    />
                  </div>
                </>
              )}
            </div>

            <button
              onClick={handleGenerateCommand}
              className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors"
            >
              Generate Installation Command
            </button>
          </div>

          {/* Command Preview Section */}
          <div className="bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Generated Command</h3>
              </div>
              <button
                onClick={copyToClipboard}
                className="text-gray-400 hover:text-blue-400 transition-colors"
                disabled={!generatedCommand}
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-grow bg-gray-900/50 p-4 rounded-lg overflow-auto">
              {generatedCommand ? (
                <code className="text-green-400 font-mono text-xs sm:text-sm break-all whitespace-pre-wrap overflow-x-auto">
                  {generatedCommand.split(' && ').map((part, index) => (
                    <span key={index} className="block sm:inline">
                      {part}
                      {index < generatedCommand.split(' && ').length - 1 && ' && \\'}
                    </span>
                  ))}
                </code>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                  No command generated yet
                </div>
              )}
            </div>
          </div>

          {/* Feedback Toast */}
          {copyFeedback && (
            <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
              {copyFeedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default VirtualizorCommandGenerator; 