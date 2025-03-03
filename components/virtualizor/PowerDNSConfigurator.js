import { useState } from 'react';
import { Clipboard, Server, Terminal, ChevronRight } from 'lucide-react';

const PowerDNSConfigurator = () => {
  const [activeTab, setActiveTab] = useState('master');
  const [formData, setFormData] = useState({
    mysqlUsername: 'root',
    mysqlPassword: '',
    virtServerIP: '',
    masterNSIP: '',
    slaveNSIP: '',
    slaveRootPass: '',
    slaveSSHPort: '22',
    slaveID: ''
  });
  const [generatedCommand, setGeneratedCommand] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(null);

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(generatedCommand);
      showFeedback("Command copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  const generateCommand = (type) => {
    const baseParams = [
      `--mysql-username=${formData.mysqlUsername}`,
      `--mysql-password='${formData.mysqlPassword}'`,
      `--virt-serverip=${formData.virtServerIP}`,
      `--masterns-ip=${formData.masterNSIP}`,
      `--slavens-ip=${formData.slaveNSIP}`,
      `--slavens-rootpass='${formData.slaveRootPass}'`
    ];

    if (formData.slaveSSHPort !== '22') {
      baseParams.push(`--slavens-sshport=${formData.slaveSSHPort}`);
    }

    if (type === 'slave') {
      if (!formData.slaveID) {
        showFeedback("Slave ID is required!");
        return;
      }
      baseParams.push(`--slavens-id=${formData.slaveID}`);
      setGeneratedCommand(`./pdns_slave_install.sh ${baseParams.join(' \\\n')}`);
    } else {
      setGeneratedCommand(`./pdns_install.sh ${baseParams.join(' \\\n')}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Server className="text-blue-400 h-8 w-8" />
          PowerDNS Configuration Wizard
        </h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('master')}
            className={`pb-2 px-4 ${activeTab === 'master' ? 'border-b-2 border-blue-500' : ''}`}
          >
            Master Setup
          </button>
          <button
            onClick={() => setActiveTab('slave')}
            className={`pb-2 px-4 ${activeTab === 'slave' ? 'border-b-2 border-blue-500' : ''}`}
          >
            Add Slave
          </button>
        </div>

        {/* Form */}
        <div className="bg-gray-800 p-6 rounded-xl mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">MySQL Username</label>
                <input
                  type="text"
                  value={formData.mysqlUsername}
                  onChange={(e) => setFormData({...formData, mysqlUsername: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-1">MySQL Password</label>
                <input
                  type="password"
                  value={formData.mysqlPassword}
                  onChange={(e) => setFormData({...formData, mysqlPassword: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Virtualizor Server IP</label>
                <input
                  type="text"
                  value={formData.virtServerIP}
                  onChange={(e) => setFormData({...formData, virtServerIP: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                  placeholder="xxx.xxx.xxx.xxx"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Master NS IP</label>
                <input
                  type="text"
                  value={formData.masterNSIP}
                  onChange={(e) => setFormData({...formData, masterNSIP: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                  placeholder="xxx.xxx.xxx.xxx"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Slave NS IP</label>
                <input
                  type="text"
                  value={formData.slaveNSIP}
                  onChange={(e) => setFormData({...formData, slaveNSIP: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                  placeholder="xxx.xxx.xxx.xxx"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Slave Root Password</label>
                <input
                  type="password"
                  value={formData.slaveRootPass}
                  onChange={(e) => setFormData({...formData, slaveRootPass: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                />
              </div>

              {activeTab === 'slave' && (
                <div>
                  <label className="block text-sm mb-1">Slave ID</label>
                  <input
                    type="number"
                    value={formData.slaveID}
                    onChange={(e) => setFormData({...formData, slaveID: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg p-2"
                    placeholder="Integer greater than 2"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm mb-1">Slave SSH Port (optional)</label>
                <input
                  type="number"
                  value={formData.slaveSSHPort}
                  onChange={(e) => setFormData({...formData, slaveSSHPort: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg p-2"
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => generateCommand(activeTab)}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg flex items-center justify-center gap-2"
            disabled={!formData.mysqlPassword || !formData.virtServerIP || !formData.masterNSIP || !formData.slaveNSIP || !formData.slaveRootPass}
          >
            <ChevronRight className="h-5 w-5" />
            Generate Installation Command
          </button>
        </div>

        {/* Generated Command */}
        {generatedCommand && (
          <div className="bg-black p-6 rounded-xl border-2 border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Generated Command</h3>
              </div>
              <button
                onClick={copyCommand}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg overflow-auto">
              <code className="text-green-400 font-mono text-sm break-all">
                {generatedCommand}
              </code>
            </div>
          </div>
        )}

        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default PowerDNSConfigurator;