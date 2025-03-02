import React, { useState } from 'react';

const VirtualizorCommandGenerator = () => {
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

  const handleGenerateCommand = () => {
    const command = generateCommand();
    if (command) {
      setGeneratedCommand(command);
    }
  };

  const copyToClipboard = () => {
    if (generatedCommand) {
      navigator.clipboard.writeText(generatedCommand);
      alert('Command copied to clipboard!');
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Virtualizor Installation Command Generator</h1>

      <div style={styles.form}>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@example.com"
          style={styles.input}
          required
        />
        {emailError && <span style={styles.error}>{emailError}</span>}

        <label>Kernel:</label>
        <select value={kernel} onChange={(e) => setKernel(e.target.value)} style={styles.input}>
          <option value="kvm">KVM</option>
          <option value="xen">Xen</option>
          <option value="xcp">XenServer / XCP-ng</option>
          <option value="lxc">LXC</option>
          <option value="openvz7">OpenVZ</option>
          <option value="proxmox">Proxmox</option>
        </select>

        <label style={styles.checkboxLabel}>
          <input type="checkbox" checked={noos} onChange={(e) => setNoos(e.target.checked)} />
          Skip OS Template Download (noos=true)
        </label>

        <label style={styles.checkboxLabel}>
          <input type="checkbox" checked={beta} onChange={(e) => setBeta(e.target.checked)} />
          Use Beta Version (beta=true)
        </label>

        {kernel === 'kvm' && (
          <label style={styles.checkboxLabel}>
            <input type="checkbox" checked={nestedVirt} onChange={(e) => setNestedVirt(e.target.checked)} />
            Enable Nested Virtualization (nested_virt=1)
          </label>
        )}

        {/* <label>LVM Volume Group (lvg):</label>
        <input type="text" value={lvg} onChange={(e) => setLvg(e.target.value)} placeholder="vg" style={styles.input} /> */}

        {/* <label>Network Interface (interface):</label>
        <input 
          type="text"
          value={interfaceName}
          onChange={(e) => setInterfaceName(e.target.value)}
          placeholder="eth0"
          style={styles.input}
        /> */}

        <label>License Key (license):</label>
        <input type="text" value={license} onChange={(e) => setLicense(e.target.value)} placeholder="Enter license key" style={styles.input} />

        <label>Mirror URL (mirror_url):</label>
        <input type="text" value={mirrorUrl} onChange={(e) => setMirrorUrl(e.target.value)} placeholder="http://mirror.example.com" style={styles.input} />

        {(kernel === 'xcp' || kernel === 'xenserver') && (
          <>
            <label>Repository Size (repo_size):</label>
            <input type="text" value={repoSize} onChange={(e) => setRepoSize(e.target.value)} placeholder="100" style={styles.input} />

            <label>Virtual Media Volume Group (virtmedia_VG):</label>
            <input type="text" value={virtmediaVG} onChange={(e) => setVirtmediaVG(e.target.value)} placeholder="Enter VG name" style={styles.input} />
          </>
        )}

        <button onClick={handleGenerateCommand} style={styles.button}>
          Generate Command
        </button>

        <button onClick={copyToClipboard} style={styles.button} disabled={!generatedCommand}>
          Copy to Clipboard
        </button>
      </div>

      <div style={styles.commandBox}>
        <h3>Generated Command:</h3>
        <pre style={styles.commandText}>{generatedCommand || 'No command generated yet.'}</pre>
      </div>
    </div>
  );
};

// Dark Mode Styles
const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '1rem',
    backgroundColor: '#1e1e1e',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)',
    color: '#f1f1f1',
  },
  title: {
    textAlign: 'center',
    color: '#ffffff',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #555',
    backgroundColor: '#2a2a2a',
    color: '#f1f1f1',
  },
  error: {
    color: '#ff4d4d',
    fontSize: '0.9rem',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  button: {
    backgroundColor: '#007acc',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
  },
  commandBox: {
    marginTop: '1rem',
    padding: '1rem',
    backgroundColor: '#282c34',
    border: '1px solid #444',
    borderRadius: '4px',
  },
  commandText: {
    backgroundColor: '#000',
    color: '#00ff00',
    padding: '1rem',
    borderRadius: '4px',
    overflowX: 'auto',
    fontFamily: 'monospace',
  },
};

export default VirtualizorCommandGenerator;