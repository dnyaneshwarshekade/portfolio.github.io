import { useState } from 'react';
import {
  Clipboard,
  Server,
  Terminal,
  ChevronRight,
  AlertTriangle,
  ChevronDown,
  Eye,
  EyeOff,
  ShieldAlert,
  Book,
  ExternalLink,
  Crown
} from 'lucide-react';

const PowerDNSConfigurator = () => {
  const [activeTab, setActiveTab] = useState('master');
  const [formData, setFormData] = useState({
    mysqlUsername: 'root',
    mysqlPassword: '',
    virtServerIP: '',
    masterNSIP: '',
    slaveNSIP: '',
    slaveRootPass: '',
    slaveSSHPort: '',
    slaveID: ''
  });
  const [generatedCommand, setGeneratedCommand] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [expandedStep, setExpandedStep] = useState(null);
  const [showMysqlPass, setShowMysqlPass] = useState(false);
  const [showSlavePass, setShowSlavePass] = useState(false);

  const troubleshootingSteps = [
    {
      title: '1. Fresh VPS Setup Recommended',
      content: `If installer fails, start with fresh VPS images to avoid lingering configuration issues.`,
      command: 'reinstall the VPS with fresh OS image'
    },
    {
      title: '2. Network Connectivity Check',
      content: `Verify port accessibility between servers:`,
      command: `telnet ${formData.masterNSIP} 3306\n` +
        `telnet ${formData.masterNSIP} 53\n` +
        `# Check both TCP/UDP for port 53`,
      firewallCommand: `firewall-cmd --add-port=3306/tcp --permanent\n` +
        `firewall-cmd --add-port=53/tcp --permanent\n` +
        `firewall-cmd --add-port=53/udp --permanent\n` +
        `firewall-cmd --reload`
    },
    {
      title: '3. Service Status Verification',
      content: `Check running services on both servers:`,
      commands: {
        pdns: 'systemctl status pdns',
        mysql: 'systemctl status mysql',
        logs: 'tail -n 50 /var/log/mysql/error.log'
      }
    },
    {
      title: '4. MySQL Remote Access Configuration',
      content: `Grant remote privileges if connection refused:`,
      steps: [
        `cat /etc/pdns/pdns.conf | grep gmysql-password`,
        `mysql -u root -p`,
        `USE mysql;`,
        `GRANT ALL ON *.* TO root@'%' IDENTIFIED BY 'YOUR_MYSQL_PASSWORD';`,
        `FLUSH PRIVILEGES;`
      ]
    }
  ];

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
    if (!formData.mysqlPassword || !formData.virtServerIP || !formData.masterNSIP || !formData.slaveNSIP || !formData.slaveRootPass) {
      showFeedback("All required fields must be filled!");
      return;
    }

    // Base setup commands
    const baseCommands = [
      'wget http://files.virtualizor.com/pdns_install.sh',
      'chmod +x pdns_install.sh'
    ];

    // Installation script selection (master or slave)
    const installScript = type === 'Additional slave' ? './pdns_slave_install.sh' : './pdns_install.sh';

    // Command parameters in a single line
    const params = [
      `--mysql-username=${formData.mysqlUsername}`,
      `--mysql-password='${formData.mysqlPassword}'`,
      `--virt-serverip=${formData.virtServerIP} \\`,  // Add `\` only here
      `--masterns-ip=${formData.masterNSIP}`,
      `--slavens-ip=${formData.slaveNSIP}`,
      `--slavens-rootpass='${formData.slaveRootPass}'`,
      `--slavens-sshport=${formData.slaveSSHPort}`
    ];
    
    // Join without extra `\`
    const command = params.join(" ");

    // // Optional parameter for non-default SSH port
    // if (formData.slaveSSHPort !== '') {
    //   params.push(`--slavens-sshport=${formData.slaveSSHPort}`);
    // }

    // Additional parameter for slave configuration
    if (type === 'Additional slave') {
      if (!formData.slaveID) {
        showFeedback("Slave ID is required!");
        return;
      }
      params.push(`--slavens-id=${formData.slaveID}`);
      baseCommands[0] = 'wget http://files.virtualizor.com/pdns_slave_install.sh';
      baseCommands[1] = 'chmod +x pdns_slave_install.sh';
    }

    // Generating the full single-line command
    const fullCommand = [
      ...baseCommands,
      `${installScript} ${params.join(' ')}`
    ].join('\n');

    setGeneratedCommand(fullCommand);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between bg-gray-800 p-6 rounded-xl shadow-lg mb-6">
          <div className="flex items-center gap-3">
            <Server className="text-yellow-400 h-8 w-8" />
            <h1 className="text-2xl font-semibold text-white">PowerDNS Configuration Wizard</h1>
          </div>
          <a
            href="https://www.virtualizor.com/docs/admin/powerdns/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-500 text-sm font-medium transition duration-200"
          >
            <Book className="h-4 w-4" />
            Official Docs
            <ExternalLink className="h-4 w-4" />
          </a>
        </header>

        {/* Enhanced Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-700">
          {['master', 'Additional slave', 'troubleshooting'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-4 flex items-center gap-2 transition-all duration-300 
                ${activeTab === tab
                  ? 'border-b-2 ' + (tab === 'troubleshooting' ? 'border-red-500 text-red-500' : 'border-blue-500 text-blue-500')
                  : 'text-gray-400 hover:text-gray-200 hover:border-b-2 hover:border-gray-400'
                }`}
            >
              {tab === 'master' && <Crown className="h-4 w-4" />}
              {tab === 'Additional slave' && <Server className="h-4 w-4" />}
              {tab === 'troubleshooting' && <ShieldAlert className="h-4 w-4" />}
              <span className="font-medium text-sm sm:text-base">
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </span>
            </button>
          ))}
        </div>

        {/* Configuration Form */}
        {activeTab !== 'troubleshooting' && (
          <div className="bg-gray-800 p-6 rounded-xl mb-6 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-gray-300">MySQL Username</label>
                  <input
                    type="text"
                    value={formData.mysqlUsername}
                    onChange={(e) => setFormData({ ...formData, mysqlUsername: e.target.value })}
                    className="w-full bg-gray-700 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-300">MySQL Password</label>
                  <div className="relative">
                    <input
                      type={showMysqlPass ? "text" : "password"}
                      value={formData.mysqlPassword}
                      onChange={(e) => setFormData({ ...formData, mysqlPassword: e.target.value })}
                      className="w-full bg-gray-700 rounded-lg p-3 pr-10 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <button
                      onClick={() => setShowMysqlPass(!showMysqlPass)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {showMysqlPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-300">Virtualizor Server IP</label>
                  <input
                    type="text"
                    value={formData.virtServerIP}
                    onChange={(e) => setFormData({ ...formData, virtServerIP: e.target.value })}
                    className="w-full bg-gray-700 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="xxx.xxx.xxx.xxx"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-gray-300">Master NS IP</label>
                  <input
                    type="text"
                    value={formData.masterNSIP}
                    onChange={(e) => setFormData({ ...formData, masterNSIP: e.target.value })}
                    className="w-full bg-gray-700 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="xxx.xxx.xxx.xxx"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-300">Slave NS IP</label>
                  <input
                    type="text"
                    value={formData.slaveNSIP}
                    onChange={(e) => setFormData({ ...formData, slaveNSIP: e.target.value })}
                    className="w-full bg-gray-700 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="xxx.xxx.xxx.xxx"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-300">Slave Root Password</label>
                  <div className="relative">
                    <input
                      type={showSlavePass ? "text" : "password"}
                      value={formData.slaveRootPass}
                      onChange={(e) => setFormData({ ...formData, slaveRootPass: e.target.value })}
                      className="w-full bg-gray-700 rounded-lg p-3 pr-10 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <button
                      onClick={() => setShowSlavePass(!showSlavePass)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {showSlavePass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {activeTab === 'Additional slave' && (
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">Slave ID</label>
                    <input
                      type="number"
                      value={formData.slaveID}
                      onChange={(e) => setFormData({ ...formData, slaveID: e.target.value })}
                      className="w-full bg-gray-700 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder="Integer greater than 2"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm mb-2 text-gray-300">Slave SSH Port</label>
                  <input
                    type="number"
                    value={formData.slaveSSHPort}
                    onChange={(e) => setFormData({ ...formData, slaveSSHPort: e.target.value })}
                    className="w-full bg-gray-700 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => generateCommand(activeTab)}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg flex items-center justify-center gap-2 text-white font-semibold transition-colors duration-200"
              disabled={!formData.mysqlPassword || !formData.virtServerIP || !formData.masterNSIP || !formData.slaveNSIP || !formData.slaveRootPass}
            >
              <ChevronRight className="h-5 w-5" />
              Generate Installation Command
            </button>
          </div>
        )}

        {/* Troubleshooting Content */}
        {activeTab === 'troubleshooting' && (
          <div className="bg-gray-800 p-6 rounded-xl space-y-4 shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-red-400">
              <AlertTriangle className="inline mr-2 h-6 w-6" />
              Common Issues & Solutions
            </h3>

            {troubleshootingSteps.map((step, index) => (
              <div key={index} className="border border-red-900/50 rounded-lg p-4">
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => setExpandedStep(expandedStep === index ? null : index)}
                >
                  <h4 className="font-semibold">{step.title}</h4>
                  <ChevronDown className={`transform transition-transform ${expandedStep === index ? 'rotate-180' : ''
                    }`} />
                </div>

                {expandedStep === index && (
                  <div className="mt-4 space-y-4">
                    <p className="text-gray-300">{step.content}</p>

                    {step.command && (
                      <div className="bg-black p-4 rounded-lg">
                        <code className="text-green-400 font-mono text-sm">
                          {step.command}
                        </code>
                      </div>
                    )}

                    {step.firewallCommand && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-400 mb-2">Firewall Configuration:</p>
                        <div className="bg-black p-4 rounded-lg">
                          <code className="text-green-400 font-mono text-sm">
                            {step.firewallCommand}
                          </code>
                        </div>
                      </div>
                    )}

                    {step.commands && (
                      <div className="space-y-2">
                        {Object.entries(step.commands).map(([service, cmd]) => (
                          <div key={service} className="bg-black p-3 rounded-lg">
                            <div className="text-gray-400 text-sm mb-1">
                              {service.toUpperCase()}:
                            </div>
                            <code className="text-green-400 font-mono text-sm">
                              {cmd}
                            </code>
                          </div>
                        ))}
                      </div>
                    )}

                    {step.steps && (
                      <div className="space-y-2">
                        {step.steps.map((cmd, cmdIndex) => (
                          <div key={cmdIndex} className="flex items-start gap-2 bg-black p-3 rounded-lg">
                            <Terminal className="flex-shrink-0 h-4 w-4 mt-1 text-green-400" />
                            <code className="text-green-400 font-mono text-sm">
                              {cmd}
                            </code>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Generated Command Section */}
        {generatedCommand && (
          <div className="bg-black p-6 rounded-xl border-2 border-gray-700 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Installation Commands</h3>
              </div>
              <button
                onClick={copyCommand}
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg overflow-auto">
              <code className="text-green-400 font-mono text-sm break-all whitespace-pre">
                {generatedCommand}
              </code>
            </div>
          </div>
        )}

        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg shadow-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default PowerDNSConfigurator;