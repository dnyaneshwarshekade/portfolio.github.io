import { useState } from 'react';
import { Network, ExternalLink, Book } from 'lucide-react';

export default function NetworkConfigGenerator() {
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
DNS1=${dnsServers}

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
        const dnsYaml = dnsServers
          .split(',')
          .map((dns) => `        - ${dns}`)
          .join('\n');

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
            interfaces: [${bondIfaces.join(', ')}]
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
            interfaces: [${bridgeInterfaces}]
      ${routesAndGateway}${macYaml}
            nameservers:
              addresses:
      ${dnsYaml}`;
        break;
    }

    setGeneratedConfig(config);
  };

  const copyToClipboard = () => {
    if (generatedConfig) {
      navigator.clipboard.writeText(generatedConfig);
      alert('Configuration copied to clipboard!');
    }
  };

  const downloadConfig = () => {
    if (!generatedConfig) return;
    let filename = 'network-config';
    switch (os) {
      case 'centos7': filename = 'ifcfg-viifbr0'; break;
      case 'almalinux8': filename = 'bridge-setup.sh'; break;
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
          <div style={styles.instructions}>
            <h3 style={styles.instructionsTitle}>Ubuntu Netplan Instructions</h3>
            <ol style={styles.instructionsList}>
              <li>Note : Take a backup of your of file</li>
              <li>Save configuration to: <code>/etc/netplan/yourserverfilename.yaml</code></li>
              <li>Apply configuration: <code>sudo netplan apply</code></li>
              <li>Install required package: <code>sudo apt install bridge-utils</code></li>
              <li>correct the syntax as per the kvm bridge guide from the office doc </li>
              {isHetzner && <li>Hetzner: IPv4 gateway configured via static routes</li>}
              {useBond && <li>Bond configuration requires LACP-enabled switch</li>}
              <li style={styles.note}>Replace all placeholder values (MAC, IPs, Gateways) with actual values</li>
            </ol>
          </div>
        );
      case 'centos7':
        return (
          <div style={styles.instructions}>
            <h3 style={styles.instructionsTitle}>CentOS 7 Instructions</h3>
            <ol style={styles.instructionsList}>
              <li>Save files in <code>/etc/sysconfig/network-scripts/</code></li>
              <li>Restart network: <code>systemctl restart network</code></li>
            </ol>
          </div>
        );
      case 'almalinux8':
        return (
          <div style={styles.instructions}>
            <h3 style={styles.instructionsTitle}>AlmaLinux 8 Instructions</h3>
            <ol style={styles.instructionsList}>
              <li>Run commands as root user</li>
              <li>Verify: <code>nmcli connection show</code></li>
            </ol>
          </div>
        );
      case 'ubuntu_legacy':
        return (
          <div style={styles.instructions}>
            <h3 style={styles.instructionsTitle}>Ubuntu Legacy Instructions</h3>
            <ol style={styles.instructionsList}>
              <li>Save to <code>/etc/network/interfaces</code></li>
              <li>Restart networking: <code>systemctl restart networking</code></li>
            </ol>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={styles.container}>
<header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-lg shadow-md w-full">
      {/* Left: Icon & Title */}
      <div className="flex items-center gap-3">
        <Network className="text-green-400 h-8 w-8" />
        <h1 className="text-xl md:text-2xl font-semibold text-white text-center md:text-left">
          Network Bridge Config Generator
        </h1>
      </div>

      {/* Right: Official Docs Link */}
      <a 
        href="https://www.virtualizor.com/docs/install/install-kvm/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-blue-400 hover:text-blue-500 text-sm font-medium transition duration-200 mt-3 md:mt-0"
      >
        <Book className="h-4 w-4" />
        Official Docs
        <ExternalLink className="h-4 w-4" />
      </a>
    </header>

      <div style={styles.form}>
        <label>OS Type:</label>
        <select value={os} onChange={(e) => setOs(e.target.value)} style={styles.input}>
          <option value="centos7">CentOS 7</option>
          <option value="almalinux8">AlmaLinux 8</option>
          <option value="ubuntu_legacy">Ubuntu Legacy</option>
          <option value="ubuntu_netplan">Ubuntu Netplan</option>
        </select>

        {os === 'ubuntu_netplan' && (
          <>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={isHetzner}
                onChange={(e) => setIsHetzner(e.target.checked)}
                style={styles.checkbox}
              />
              Hetzner Server
            </label>

            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={useBond}
                onChange={(e) => setUseBond(e.target.checked)}
                style={styles.checkbox}
              />
              Use Bond Network
            </label>

            {useBond && (
              <>
                <label>Bond Interfaces (comma-separated):</label>
                <input
                  type="text"
                  value={bondInterfaces}
                  onChange={(e) => setBondInterfaces(e.target.value)}
                  placeholder="eth0,eth1"
                  style={styles.input}
                />
              </>
            )}

            <label>IPv6 Address:</label>
            <input
              type="text"
              value={ipv6Address}
              onChange={(e) => setIpv6Address(e.target.value)}
              placeholder="2001:db8::1/64"
              style={styles.input}
            />

            <label>IPv6 Gateway:</label>
            <input
              type="text"
              value={ipv6Gateway}
              onChange={(e) => setIpv6Gateway(e.target.value)}
              placeholder="2001:db8::ffff"
              style={styles.input}
            />

            <label>MAC Address:</label>
            <input
              type="text"
              value={macAddress}
              onChange={(e) => setMacAddress(e.target.value)}
              placeholder="00:16:3e:7f:ae:93"
              style={styles.input}
            />
          </>
        )}

        <label>Network Interface:</label>
        <input
          type="text"
          value={interfaceName}
          onChange={(e) => setInterfaceName(e.target.value)}
          style={styles.input}
        />

        <label>IPv4 Address:</label>
        <input
          type="text"
          value={ipv4Address}
          onChange={(e) => setIpv4Address(e.target.value)}
          style={styles.input}
        />

        <label>IPv4 Netmask:</label>
        <input
          type="text"
          value={ipv4Netmask}
          onChange={(e) => setIpv4Netmask(e.target.value)}
          style={styles.input}
        />

        <label>IPv4 Gateway:</label>
        <input
          type="text"
          value={ipv4Gateway}
          onChange={(e) => setIpv4Gateway(e.target.value)}
          style={styles.input}
        />

        <label>DNS Servers (comma-separated):</label>
        <input
          type="text"
          value={dnsServers}
          onChange={(e) => setDnsServers(e.target.value)}
          style={styles.input}
        />

        <button onClick={generateConfig} style={styles.button}>
          Generate Configuration
        </button>
      </div>

      {getInstructions()}

      <div style={styles.configBox}>
        <div style={styles.configHeader}>
          <span style={styles.filename}>
            {os === 'ubuntu_netplan' ? '01-netcfg.yaml' :
              os === 'almalinux8' ? 'bridge-commands.sh' :
                os === 'ubuntu_legacy' ? 'interfaces' : 'ifcfg-viifbr0'}
          </span>
          <div style={styles.buttonGroup}>
            <button onClick={copyToClipboard} style={styles.button}>
              Copy
            </button>
            <button onClick={downloadConfig} style={styles.button}>
              Download
            </button>
          </div>
        </div>
        <pre style={styles.editor}>{generatedConfig}</pre>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '1rem',
    backgroundColor: '#1e1e1e',
    borderRadius: '4px',
    color: '#d4d4d4',
    fontFamily: 'monospace'
  },
  title: {
    textAlign: 'center',
    color: '#569cd6',
    marginBottom: '1.5rem'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '1rem'
  },
  input: {
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #3c3c3c',
    backgroundColor: '#252526',
    color: '#d4d4d4'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    margin: '10px 0'
  },
  checkbox: {
    width: '16px',
    height: '16px'
  },
  configBox: {
    border: '1px solid #3c3c3c',
    borderRadius: '4px',
    marginTop: '1rem'
  },
  configHeader: {
    backgroundColor: '#252526',
    padding: '0.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #3c3c3c'
  },
  filename: {
    color: '#9cdcfe'
  },
  editor: {
    backgroundColor: '#1e1e1e',
    padding: '1rem',
    whiteSpace: 'pre-wrap',
    minHeight: '200px',
    color: '#d4d4d4'
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.5rem'
  },
  button: {
    backgroundColor: '#007acc',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    border: 'none'
  },
  instructions: {
    backgroundColor: '#252526',
    padding: '1rem',
    borderRadius: '4px',
    margin: '1rem 0'
  },
  instructionsTitle: {
    color: '#569cd6',
    marginTop: 0
  },
  instructionsList: {
    lineHeight: '1.6',
    margin: '0.5rem 0'
  },
  note: {
    backgroundColor: '#3a3d41',
    padding: '0.5rem',
    borderRadius: '4px',
    margin: '0.5rem 0'
  }
};
