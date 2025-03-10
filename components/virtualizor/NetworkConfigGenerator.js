import { useState } from 'react';
import { Network, ExternalLink, Book, Clipboard, Download, Server, Cpu, Terminal, ChevronDown } from 'lucide-react';

const NetworkConfigGenerator = () => {
  // Original state management
  const [os, setOs] = useState('centos7');
  const [interfaceName, setInterfaceName] = useState('eth0');
  const [ipv4Address, setIpv4Address] = useState('');
  const [ipv4Netmask, setIpv4Netmask] = useState('');
  const [ipv4Gateway, setIpv4Gateway] = useState('');
  const [ipv6Address, setIpv6Address] = useState('');
  const [ipv6Gateway, setIpv6Gateway] = useState('');
  const [dnsServers, setDnsServers] = useState('');
  const [macAddress, setMacAddress] = useState('');
  const [generatedConfig, setGeneratedConfig] = useState('');
  const [isHetzner, setIsHetzner] = useState(false);
  const [useBond, setUseBond] = useState(false);
  const [bondInterfaces, setBondInterfaces] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [expandedAdvanced, setExpandedAdvanced] = useState(false);
  const [useGoogleIPv4DNS, setUseGoogleIPv4DNS] = useState(false);
  const [useGoogleIPv6DNS, setUseGoogleIPv6DNS] = useState(false);
  // Preserved original logic
  const netmaskToCIDR = (netmask) => {
    const parts = netmask.split('.').map(Number);
    if (parts.length !== 4) return '';
    return parts.reduce((acc, part) => acc + part.toString(2).replace(/0/g, '').length, 0);
  };


  const generateConfig = () => {
    let config = '';
    const cidr = netmaskToCIDR(ipv4Netmask);

    switch (os) {
      case 'centos7':
        config = `# /etc/sysconfig/network-scripts/ifcfg-viifbr0
DEVICE=viifbr0
TYPE=Bridge
BOOTPROTO=static
IPADDR=${ipv4Address}
NETMASK=${ipv4Netmask}
GATEWAY=${ipv4Gateway}
ONBOOT=yes

# /etc/sysconfig/network-scripts/ifcfg-${interfaceName}
DEVICE=${interfaceName}
BRIDGE=viifbr0
ONBOOT=yes`;
        break;

      case 'almalinux8':
        config = `nmcli connection add type bridge con-name viifbr0 ifname viifbr0
nmcli connection modify viifbr0 bridge.stp no
nmcli connection modify viifbr0 ipv4.addresses '${ipv4Address}/${cidr}' ipv4.gateway '${ipv4Gateway}' ipv4.dns '${dnsServers.replace(/,/g, ' ')}' ipv4.method manual
nmcli connection modify ${interfaceName} master viifbr0
nmcli connection modify viifbr0 connection.autoconnect-slaves 1
nmcli connection up viifbr0
nmcli connection up ${interfaceName}`;
        break;

      case 'ubuntu_legacy':
        config = `auto viifbr0
iface viifbr0 inet static
    address ${ipv4Address}
    netmask ${ipv4Netmask}
    gateway ${ipv4Gateway}
    dns-nameservers ${dnsServers}
    bridge_ports ${interfaceName}
    bridge_stp off
    bridge_fd 0
    bridge_maxwait 0`;
        break;

        case 'ubuntu_netplan':
          const dnsList = dnsServers.split(',').map((dns) => dns.trim());
          const dnsYaml = `nameservers:\n        addresses:\n` +
                           dnsList.map((dns) => `          - ${dns}`).join('\n');
        
          console.log(dnsYaml);
        const addresses = [];
        if (ipv4Address && cidr) addresses.push(`- ${ipv4Address}/${cidr}`);
        if (ipv6Address) addresses.push(`- "${ipv6Address}"`);

        let bondsSection = '';
        let ethernetsSection = '';
        let bridgeInterfaces = interfaceName;

        if (useBond && bondInterfaces) {
          const bondIfaces = bondInterfaces.split(',').map(i => i.trim());
          bondsSection = `
    bonds:
        bond0:
            interfaces: 
            ${bondIfaces.map((iface, index) => index === 0 ? `- ${iface}` : `            - ${iface}`).join('\n')}
            parameters:
                lacp-rate: fast
                mode: 802.3ad
                transmit-hash-policy: layer2`;

          ethernetsSection = `
  ethernets:
    ${bondIfaces.map(iface => `${iface}: {}`).join('\n    ')}`;

          bridgeInterfaces = 'bond0';
        } else {
          ethernetsSection = `
  ethernets:
    ${interfaceName}:
      dhcp4: no`;
        }

        const routesAndGateway = isHetzner
          ? `      routes:
        - on-link: true
          to: 0.0.0.0/0
          via: ${ipv4Gateway}
      gateway6: fe80::1`
          : `      gateway4: ${ipv4Gateway}
      ${ipv6Gateway ? `gateway6: "${ipv6Gateway}"` : ''}`;

        const macYaml = macAddress ? `\n      macaddress: ${macAddress}` : '';

  config = `network:
  version: 2
  renderer: networkd${bondsSection}${ethernetsSection}
  bridges:
    viifbr0:
      addresses:
${addresses.map(a => `        ${a}`).join('\n')}
      interfaces: [ ${bridgeInterfaces} ]
${routesAndGateway}${macYaml}
      ${dnsYaml}`;
        break;
    }

    setGeneratedConfig(config);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedConfig);
      setCopyFeedback('Configuration copied to clipboard!');
      setTimeout(() => setCopyFeedback(null), 2000);
    } catch (err) {
      setCopyFeedback('Failed to copy configuration!');
      setTimeout(() => setCopyFeedback(null), 2000);
    }
  };

  const downloadConfig = () => {
    if (!generatedConfig) return;
    let filename = 'network-config';
    switch (os) {
      case 'centos7': filename = 'ifcfg-viifbr0'; break;
      case 'almalinux8/9.x': filename = 'nmcli connection '; break;
      case 'ubuntu_legacy': filename = 'interfaces'; break;
      case 'ubuntu_netplan': filename = '01-netcfg.yaml'; break;
    }

    const blob = new Blob([generatedConfig], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getInstructions = () => {
    switch (os) {
      case 'ubuntu_netplan':
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">Ubuntu Netplan Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Backup existing config: <code className="text-green-400">sudo cp /etc/netplan/*.yaml ~/backup/</code></li>
              {/* <li>Save to: <code className="text-green-400">/etc/netplan/{filename}</code></li> */}
              <li>Apply: <code className="text-green-400">sudo netplan generate sudo netplan apply</code></li>
              {isHetzner && <li>Hetzner: Verify static routes in configuration</li>}
              {useBond && <li>Ensure network switch supports LACP bonding</li>}
            </ol>
          </div>
        );
      case 'centos7':
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">CentOS 7 Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Save files to: <code className="text-green-400">/etc/sysconfig/network-scripts/</code></li>
              <li>Restart network: <code className="text-green-400">systemctl restart network</code></li>
            </ol>
          </div>
        );
      case 'almalinux8':
        return (
          <div className="space-y-2 text-sm">
          <h4 className="font-semibold text-blue-400">AlmaLinux 8 Instructions</h4>
          <ol className="list-decimal list-inside space-y-1">
            <li>Run as root: <code className="text-green-400">brctl show</code></li>
            <li>
              Verify: <code className="text-green-400">nmcli connection show if bridge name start with &apos;System eno1&apos; then need to type this into the interface</code>
            </li>
            <li>Note: <code className="text-red-400">Dont Use ipv6 nameserver for AlmaLinux</code></li>
          </ol>
        </div>
        );
      case 'ubuntu_legacy':
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">Ubuntu Legacy Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Save to: <code className="text-green-400">/etc/network/interfaces</code></li>
              <li>Restart: <code className="text-green-400">systemctl restart networking</code></li>
            </ol>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
          <div className="flex items-center gap-3">
            <Network className="text-blue-400 h-8 w-8" />
            <h1 className="text-2xl font-bold">Virtualizor KVM Bridge Config Generator</h1>
          </div>
          <a 
            href="https://www.virtualizor.com/docs/kvm-bridge/" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
          >
            <Book className="h-4 w-4" />
            Official Documentation
            <ExternalLink className="h-4 w-4" />
          </a>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_2fr] gap-6">
          {/* Configuration Panel */}
          <div className="bg-gray-800 p-6 rounded-xl space-y-6">
            <div className="space-y-4">
              {/* OS Selection */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Server className="h-4 w-4 text-blue-400" />
                  Operating System
                </label>
                <select
                  value={os}
                  onChange={(e) => setOs(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="centos7">CentOS 7</option>
                  <option value="almalinux8">AlmaLinux 8.x/9.x</option>
                  <option value="ubuntu_legacy">Ubuntu Legacy</option>
                  <option value="ubuntu_netplan">Ubuntu Netplan</option>
                </select>
              </div>

              {/* Network Interface */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-blue-400" />
                  Network Interface
                </label>
                <input
                  type="text"
                  value={interfaceName}
                  onChange={(e) => setInterfaceName(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                  placeholder="eth0"
                />
              </div>

              {/* IPv4 Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">IPv4 Address</label>
                  <input
                    type="text"
                    value={ipv4Address}
                    onChange={(e) => setIpv4Address(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                    placeholder="192.168.1.10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Netmask</label>
                  <input
                    type="text"
                    value={ipv4Netmask}
                    onChange={(e) => setIpv4Netmask(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                    placeholder="255.255.255.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Gateway</label>
                  <input
                    type="text"
                    value={ipv4Gateway}
                    onChange={(e) => setIpv4Gateway(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                    placeholder="192.168.1.1"
                  />
                </div>
              </div>

              {/* DNS Servers */}
              <div>
                <label className="block text-sm font-medium mb-2">DNS Servers</label>
                <input
                  type="text"
                  value={dnsServers}
                  onChange={(e) => setDnsServers(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                  placeholder="8.8.8.8, 8.8.4.4"
                />
              </div>

              <div className="flex flex-col gap-2 mt-2">
  {/* Google IPv4 Checkbox */}
  <div className="flex items-center gap-3">
    <input
      type="checkbox"
      checked={useGoogleIPv4DNS}
      onChange={(e) => {
        setUseGoogleIPv4DNS(e.target.checked);
        setDnsServers(prev => {
          let dnsList = prev.split(',').map(dns => dns.trim()).filter(Boolean);
          if (e.target.checked) {
            dnsList.push('8.8.8.8', '8.8.4.4');
          } else {
            dnsList = dnsList.filter(dns => dns !== '8.8.8.8' && dns !== '8.8.4.4');
          }
          return dnsList.join(', ');
        });
      }}
      className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
    />
    <label className="text-sm">Use Google Public DNS (IPv4: 8.8.8.8, 8.8.4.4)</label>
  </div>

  {/* Google IPv6 Checkbox */}
  <div className="flex items-center gap-3">
  <input
    type="checkbox"
    checked={useGoogleIPv6DNS}
    onChange={(e) => {
      setUseGoogleIPv6DNS(e.target.checked);
      setDnsServers((prev) => {
        let dnsList = prev.split(',').map((dns) => dns.trim()).filter(Boolean);
        if (e.target.checked) {
          dnsList.push('2001:4860:4860::8888', '2001:4860:4860::8844');
        } else {
          dnsList = dnsList.filter(
            (dns) => dns !== '2001:4860:4860::8888' && dns !== '2001:4860:4860::8844'
          );
        }
        return dnsList.join(', ');
      });
    }}
    disabled={os === 'almalinux8'}
    className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded disabled:opacity-50"
  />
  <label className={`text-sm ${os === 'almalinux8' ? 'opacity-50 cursor-not-allowed' : ''}`}>
    Use Google Public DNS (IPv6: 2001:4860:4860::8888, 2001:4860:4860::8844)
  </label>
</div>
</div>

              {/* Advanced Options */}
              <div className="border-t border-gray-700 pt-4">
                <button
                  onClick={() => setExpandedAdvanced(!expandedAdvanced)}
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 w-full"
                >
                  <ChevronDown className={`transition-transform ${expandedAdvanced ? 'rotate-180' : ''}`} />
                  <span>Advanced Configuration</span>
                </button>

                {expandedAdvanced && (
                  <div className="mt-4 space-y-4">
                    {os === 'ubuntu_netplan' && (
                      <>
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isHetzner}
                            onChange={(e) => setIsHetzner(e.target.checked)}
                            className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
                          />
                          <label className="text-sm">Hetzner Server Configuration</label>
                        </div>

                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={useBond}
                            onChange={(e) => setUseBond(e.target.checked)}
                            className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
                          />
                          <label className="text-sm">Bond Interface confguration</label>
                        </div>

                        {useBond && (
                          <div>
                            <label className="block text-sm font-medium mb-2">Bond Interfaces</label>
                            <input
                              type="text"
                              value={bondInterfaces}
                              onChange={(e) => setBondInterfaces(e.target.value)}
                              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                              placeholder="eth0, eth1"
                            />
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium mb-2">IPv6 Address</label>
                          <input
                            type="text"
                            value={ipv6Address}
                            onChange={(e) => setIpv6Address(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                            placeholder="2001:db8::1/64"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">IPv6 Gateway</label>
                          <input
                            type="text"
                            value={ipv6Gateway}
                            onChange={(e) => setIpv6Gateway(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                            placeholder="2001:db8::ffff"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">MAC Address</label>
                          <input
                            type="text"
                            value={macAddress}
                            onChange={(e) => setMacAddress(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                            placeholder="00:16:3e:7f:ae:93"
                          />
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={generateConfig}
              className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              Generate Network Configuration
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-gray-800 p-6 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Terminal className="h-5 w-5 text-blue-400" />
                Configuration Output
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
                  disabled={!generatedConfig}
                >
                  <Clipboard className="h-5 w-5" />
                </button>
                <button
                  onClick={downloadConfig}
                  className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
                  disabled={!generatedConfig}
                >
                  <Download className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="bg-black p-4 rounded-lg border border-gray-700 max-h-[500px] overflow-auto">
              {generatedConfig ? (
                <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">
                  {generatedConfig}
                </pre>
              ) : (
                <div className="text-gray-400 text-center py-4">
                  Generate configuration to see results
                </div>
              )}
            </div>

            {generatedConfig && (
              <div className="bg-gray-700 p-4 rounded-lg">
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-blue-400">
                  <Book className="h-4 w-4" />
                  Implementation Instructions
                </h4>
                {getInstructions()}
              </div>
            )}
            {(
  <div className="bg-gray-700 p-4 rounded-lg">
    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2 text-red-400">
      <Book className="h-4 w-4" />
      Important Note
    </h4>
    <p className="text-red-300 text-xs">
      Please cross-check the output with the official documentation provided in the link above. Click, compare, and verify before using.
    </p>
  </div>
)}
          </div>
        </div>

        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default NetworkConfigGenerator;