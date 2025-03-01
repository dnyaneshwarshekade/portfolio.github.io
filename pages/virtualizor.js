import { useState } from 'react';

export default function Home() {
  const [os, setOs] = useState('centos7');
  const [interfaceName, setInterfaceName] = useState('eth0');
  const [ipv4Address, setIpv4Address] = useState('');
  const [ipv4Netmask, setIpv4Netmask] = useState('');
  const [ipv4Gateway, setIpv4Gateway] = useState('');
  const [dnsServers, setDnsServers] = useState('');
  const [generatedConfig, setGeneratedConfig] = useState('');

  const generateConfig = () => {
    let config = '';

    if (os === 'centos7') {
      config = `DEVICE=${interfaceName}\nTYPE=Bridge\nBOOTPROTO=static\nIPADDR=${ipv4Address}\nNETMASK=${ipv4Netmask}\nGATEWAY=${ipv4Gateway}\nONBOOT=yes\nDNS1=${dnsServers}`;
    } else if (os === 'ubuntu_netplan') {
      config = `network:\n  version: 2\n  renderer: networkd\n  ethernets:\n    ${interfaceName}:\n      dhcp4: no\n  bridges:\n    viifbr0:\n      addresses: [${ipv4Address}/${ipv4Netmask}]\n      gateway4: ${ipv4Gateway}\n      nameservers:\n        addresses: [${dnsServers}]`;
    }

    setGeneratedConfig(config);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedConfig);
    alert('Configuration copied to clipboard!');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>KVM Bridge Configuration Generator</h1>
      <form style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="os">Select Operating System:</label>
          <select
            id="os"
            value={os}
            onChange={(e) => setOs(e.target.value)}
            style={styles.input}
          >
            <option value="centos7">CentOS 7 (Without NetworkManager)</option>
            <option value="almalinux8">AlmaLinux 8.x / 9.x</option>
            <option value="ubuntu_legacy">Ubuntu (Legacy /etc/network/interfaces)</option>
            <option value="ubuntu_netplan">Ubuntu 18.04 or higher (Netplan)</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="interface">Network Interface (e.g., eth0, ens3):</label>
          <input
            type="text"
            id="interface"
            value={interfaceName}
            onChange={(e) => setInterfaceName(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="ipv4_address">IPv4 Address:</label>
          <input
            type="text"
            id="ipv4_address"
            value={ipv4Address}
            onChange={(e) => setIpv4Address(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="ipv4_netmask">IPv4 Netmask:</label>
          <input
            type="text"
            id="ipv4_netmask"
            value={ipv4Netmask}
            onChange={(e) => setIpv4Netmask(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="ipv4_gateway">IPv4 Gateway:</label>
          <input
            type="text"
            id="ipv4_gateway"
            value={ipv4Gateway}
            onChange={(e) => setIpv4Gateway(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="dns">DNS Servers (Comma-separated):</label>
          <input
            type="text"
            id="dns"
            value={dnsServers}
            onChange={(e) => setDnsServers(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <button
          type="button"
          onClick={generateConfig}
          style={styles.button}
        >
          Generate Config
        </button>
      </form>

      <div style={styles.formGroup}>
        <label htmlFor="output">Generated Configuration:</label>
        <textarea
          id="output"
          value={generatedConfig}
          readOnly
          style={{ ...styles.input, height: '150px' }}
        />
      </div>

      <button
        type="button"
        onClick={copyToClipboard}
        style={styles.button}
      >
        Copy to Clipboard
      </button>
    </div>
  );
}

const styles = {
    container: {
      maxWidth: '800px',
      margin: '50px auto',
      padding: '20px',
      background: '#2d2d2d',
      borderRadius: '8px',
      boxShadow: '0 0 10px rgba(0, 0, 0, 0.3)',
      color: '#e0e0e0',
    },
    title: {
      textAlign: 'center',
      color: '#f0f0f0',
      marginBottom: '30px',
    },
    form: {
      marginBottom: '20px',
    },
    formGroup: {
      marginBottom: '15px',
    },
    input: {
      width: '100%',
      padding: '8px',
      boxSizing: 'border-box',
      border: '1px solid #444',
      borderRadius: '4px',
      background: '#1a1a1a',
      color: '#e0e0e0',
      fontSize: '14px',
    },
    button: {
      display: 'inline-block',
      padding: '10px 20px',
      background: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'background 0.3s ease',
      margin: '5px',
      '&:hover': {
        background: '#0056b3',
      },
    },
  };