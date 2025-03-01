import { useState } from 'react';

export default function Home() {
  const [os, setOs] = useState('centos7');
  const [interfaceName, setInterfaceName] = useState('eth0');
  const [ipv4Address, setIpv4Address] = useState('');
  const [ipv4Netmask, setIpv4Netmask] = useState('');
  const [ipv4Gateway, setIpv4Gateway] = useState('');
  const [dnsServers, setDnsServers] = useState('');
  const [generatedConfig, setGeneratedConfig] = useState('');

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
nmcli connection modify viifbr0 ipv4.addresses ${ipv4Address}/${cidr} ipv4.gateway ${ipv4Gateway} ipv4.dns ${dnsServers.replace(/,/g, ' ')} ipv4.method manual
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
        config = `network:
  version: 2
  renderer: networkd
  ethernets:
    ${interfaceName}:
      dhcp4: no
  bridges:
    viifbr0:
      addresses:
        - ${ipv4Address}/${cidr}
      gateway4: ${ipv4Gateway}
      nameservers:
        addresses:
${dnsYaml}
      interfaces: [${interfaceName}]`;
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
      case 'centos7':
        filename = 'ifcfg-viifbr0';
        break;
      case 'almalinux8':
        filename = 'bridge-setup.sh';
        break;
      case 'ubuntu_legacy':
        filename = 'interfaces';
        break;
      case 'ubuntu_netplan':
        filename = '01-netcfg.yaml';
        break;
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

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>KVM Bridge Configuration Generator</h1>

      {/* FORM INPUTS */}
      <div style={styles.form}>
        <label>OS Type:</label>
        <select value={os} onChange={(e) => setOs(e.target.value)} style={styles.input}>
          <option value="centos7">CentOS 7</option>
          <option value="almalinux8">AlmaLinux 8</option>
          <option value="ubuntu_legacy">Ubuntu (Legacy / ifupdown)</option>
          <option value="ubuntu_netplan">Ubuntu (Netplan)</option>
        </select>

        <label>Interface Name:</label>
        <input type="text" value={interfaceName} onChange={(e) => setInterfaceName(e.target.value)} style={styles.input} />

        <label>IPv4 Address:</label>
        <input type="text" value={ipv4Address} onChange={(e) => setIpv4Address(e.target.value)} style={styles.input} />

        <label>IPv4 Netmask:</label>
        <input type="text" value={ipv4Netmask} onChange={(e) => setIpv4Netmask(e.target.value)} style={styles.input} />

        <label>IPv4 Gateway:</label>
        <input type="text" value={ipv4Gateway} onChange={(e) => setIpv4Gateway(e.target.value)} style={styles.input} />

        <label>DNS Servers (comma-separated):</label>
        <input type="text" value={dnsServers} onChange={(e) => setDnsServers(e.target.value)} style={styles.input} />

        <button onClick={generateConfig} style={styles.button}>Generate Configuration</button>
      </div>

      {/* CONFIG OUTPUT */}
      <div style={styles.configBox}>
        <div style={styles.configHeader}>
          <span style={styles.filename}>
            {os === 'ubuntu_netplan'
              ? '01-netcfg.yaml'
              : os === 'almalinux8'
              ? 'bridge-commands.sh'
              : os === 'ubuntu_legacy'
              ? 'interfaces'
              : 'ifcfg-viifbr0'}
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
  container: { maxWidth: '800px', margin: '2rem auto', padding: '1rem', backgroundColor: '#1e1e1e', borderRadius: '4px', color: '#d4d4d4', fontFamily: 'monospace' },
  title: { textAlign: 'center', color: '#569cd6', marginBottom: '1.5rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1rem' },
  input: { padding: '0.5rem', borderRadius: '4px', border: '1px solid #3c3c3c', backgroundColor: '#252526', color: '#d4d4d4' },
  configBox: { border: '1px solid #3c3c3c', borderRadius: '4px', marginTop: '1rem' },
  configHeader: { backgroundColor: '#252526', padding: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #3c3c3c' },
  filename: { color: '#9cdcfe' },
  editor: { backgroundColor: '#1e1e1e', padding: '1rem', whiteSpace: 'pre-wrap', minHeight: '200px', color: '#d4d4d4' },
  buttonGroup: { display: 'flex', gap: '0.5rem' },
  button: { backgroundColor: '#007acc', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' },
};