import { useState } from 'react';

export default function Home() {
  const [os, setOs] = useState('centos7');
  const [interfaceName, setInterfaceName] = useState('ens3');
  const [ipv4Address, setIpv4Address] = useState('');
  const [ipv4Netmask, setIpv4Netmask] = useState('');
  const [ipv4Gateway, setIpv4Gateway] = useState('');
  const [ipv6Address, setIpv6Address] = useState('');
  const [ipv6Gateway, setIpv6Gateway] = useState('');
  const [dnsServers, setDnsServers] = useState('');
  const [macAddress, setMacAddress] = useState('');
  const [useHetznerConfig, setUseHetznerConfig] = useState(false);
  const [useBondNetwork, setUseBondNetwork] = useState(false);
  const [generatedConfig, setGeneratedConfig] = useState('');

  const netmaskToCIDR = (netmask) => {
    const parts = netmask.split('.').map(Number);
    if (parts.length !== 4) return '';
    return parts.reduce((acc, part) => acc + part.toString(2).replace(/0/g, '').length, 0);
  };

  const generateConfig = () => {
    let config = '';
    const cidr = netmaskToCIDR(ipv4Netmask);
    const dnsYaml = dnsServers.split(',').map(dns => `        - ${dns}`).join('\n');

    if (os === 'ubuntu_netplan') {
      if (useBondNetwork) {
        config = `network:
    bonds:
        bond0:
            interfaces:
            - eth0
            - eth1
            parameters:
                lacp-rate: fast
                mode: 802.3ad
                transmit-hash-policy: layer2
    ethernets:
        eth0: {}
        eth1: {}
    version: 2
    bridges:
        viifbr0:
          addresses: 
          - ${ipv4Address}/${cidr}
          interfaces: [ bond0 ]
          gateway4: ${ipv4Gateway}
          macaddress: ${macAddress}
          nameservers:
            addresses:
${dnsYaml}`;
      } else if (useHetznerConfig) {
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
        - "${ipv6Address}/64"
      interfaces: [ ${interfaceName} ]
      routes:
        - on-link: true
          to: 0.0.0.0/0
          via: ${ipv4Gateway}
      gateway6: ${ipv6Gateway}
      macaddress: ${macAddress}
      nameservers:
         addresses:
${dnsYaml}`;
      } else {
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
        - "${ipv6Address}/64"
      interfaces: [ ${interfaceName} ]
      gateway4: ${ipv4Gateway}
      gateway6: "${ipv6Gateway}"
      macaddress: ${macAddress}
      nameservers:
         addresses:
${dnsYaml}`;
      }
    }

    setGeneratedConfig(config);
  };

  const copyToClipboard = () => {
    if (generatedConfig) {
      navigator.clipboard.writeText(generatedConfig);
      alert('Configuration copied to clipboard!');
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>KVM Bridge Configuration Generator</h1>

      <div style={styles.form}>
        <label>OS Type:</label>
        <select value={os} onChange={(e) => setOs(e.target.value)} style={styles.input}>
          <option value="centos7">CentOS 7</option>
          <option value="almalinux8">AlmaLinux 8</option>
          <option value="ubuntu_legacy">Ubuntu (Legacy / ifupdown)</option>
          <option value="ubuntu_netplan">Ubuntu (Netplan)</option>
        </select>

        {os === 'ubuntu_netplan' && (
          <>
            <label><input type="checkbox" checked={useHetznerConfig} onChange={() => setUseHetznerConfig(!useHetznerConfig)} /> Use Hetzner Configuration</label>
            <label><input type="checkbox" checked={useBondNetwork} onChange={() => setUseBondNetwork(!useBondNetwork)} /> Use Bond Network</label>
          </>
        )}

        <label>Interface Name:</label>
        <input type="text" value={interfaceName} onChange={(e) => setInterfaceName(e.target.value)} style={styles.input} />

        <label>IPv4 Address:</label>
        <input type="text" value={ipv4Address} onChange={(e) => setIpv4Address(e.target.value)} style={styles.input} />

        <label>IPv4 Netmask:</label>
        <input type="text" value={ipv4Netmask} onChange={(e) => setIpv4Netmask(e.target.value)} style={styles.input} />

        <label>IPv4 Gateway:</label>
        <input type="text" value={ipv4Gateway} onChange={(e) => setIpv4Gateway(e.target.value)} style={styles.input} />

        <label>IPv6 Address:</label>
        <input type="text" value={ipv6Address} onChange={(e) => setIpv6Address(e.target.value)} style={styles.input} />

        <label>IPv6 Gateway:</label>
        <input type="text" value={ipv6Gateway} onChange={(e) => setIpv6Gateway(e.target.value)} style={styles.input} />

        <label>MAC Address:</label>
        <input type="text" value={macAddress} onChange={(e) => setMacAddress(e.target.value)} style={styles.input} />

        <label>DNS Servers (comma-separated):</label>
        <input type="text" value={dnsServers} onChange={(e) => setDnsServers(e.target.value)} style={styles.input} />

        <button onClick={generateConfig} style={styles.button}>Generate Configuration</button>
      </div>

      <div style={styles.configBox}>
        <div style={styles.configHeader}>
          <span style={styles.filename}>01-netcfg.yaml</span>
          <button onClick={copyToClipboard} style={styles.button}>Copy</button>
        </div>
        <pre style={styles.editor}>{generatedConfig}</pre>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '800px', margin: '2rem auto', padding: '1rem', backgroundColor: '#1e1e1e', color: '#d4d4d4', fontFamily: 'monospace' },
  title: { textAlign: 'center', color: '#569cd6', marginBottom: '1.5rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1rem' },
  input: { padding: '0.5rem', borderRadius: '4px', border: '1px solid #3c3c3c', backgroundColor: '#252526', color: '#d4d4d4' },
  configBox: { border: '1px solid #3c3c3c', borderRadius: '4px', marginTop: '1rem' },
  configHeader: { backgroundColor: '#252526', padding: '0.5rem', display: 'flex', justifyContent: 'space-between' },
  filename: { color: '#9cdcfe' },
  editor: { backgroundColor: '#1e1e1e', padding: '1rem', whiteSpace: 'pre-wrap', minHeight: '200px' },
  button: { backgroundColor: '#007acc', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' },
};