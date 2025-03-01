import { useState } from 'react';

const VirtualizorCommandGenerator = () => {
  const [email, setEmail] = useState('');
  const [kernel, setKernel] = useState('kvm');
  const [noos, setNoos] = useState(false);
  const [beta, setBeta] = useState(false);
  const [nestedVirt, setNestedVirt] = useState(false);
  const [lvg, setLvg] = useState('');
  const [interfaceName, setInterfaceName] = useState('eth0');
  const [license, setLicense] = useState('');
  const [mirrorUrl, setMirrorUrl] = useState('');
  const [repoSize, setRepoSize] = useState('');
  const [generatedCommand, setGeneratedCommand] = useState('');

  const generateCommand = () => {
    let command = './install.sh';

    // Required parameters
    command += ` email=${email} kernel=${kernel}`;

    // Optional parameters
    if (noos) command += ' noos=true';
    if (beta) command += ' beta=true';
    if (nestedVirt && kernel === 'kvm') command += ' nested_virt=1';
    if (lvg) command += ` lvg=${lvg}`;
    if (interfaceName) command += ` interface=${interfaceName}`;
    if (license) command += ` license=${license}`;
    if (mirrorUrl) command += ` mirror_url=${mirrorUrl}`;
    if (repoSize && (kernel === 'xcp' || kernel === 'xenserver')) command += ` repo_size=${repoSize}`;

    setGeneratedCommand(command);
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
        <label>Admin Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          style={styles.input}
          required
        />

        <label>Kernel Type:</label>
        <select value={kernel} onChange={(e) => setKernel(e.target.value)} style={styles.input}>
          <option value="kvm">KVM</option>
          <option value="xen">Xen</option>
          <option value="xcp">XenServer / XCP-ng</option>
          <option value="lxc">LXC</option>
          <option value="openvz7">OpenVZ</option>
          <option value="proxmox">Proxmox</option>
        </select>

        <label style={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={noos}
            onChange={(e) => setNoos(e.target.checked)}
            style={styles.checkbox}
          />
          Skip OS Template Download (noos=true)
        </label>

        <label style={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={beta}
            onChange={(e) => setBeta(e.target.checked)}
            style={styles.checkbox}
          />
          Use Beta Version (beta=true)
        </label>

        {kernel === 'kvm' && (
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={nestedVirt}
              onChange={(e) => setNestedVirt(e.target.checked)}
              style={styles.checkbox}
            />
            Enable Nested Virtualization (nested_virt=1)
          </label>
        )}

        <label>Volume Group (LVM):</label>
        <input
          type="text"
          value={lvg}
          onChange={(e) => setLvg(e.target.value)}
          placeholder="e.g., vg"
          style={styles.input}
        />

        <label>Network Interface:</label>
        <input
          type="text"
          value={interfaceName}
          onChange={(e) => setInterfaceName(e.target.value)}
          placeholder="e.g., eth0"
          style={styles.input}
        />

        <label>License Key:</label>
        <input
          type="text"
          value={license}
          onChange={(e) => setLicense(e.target.value)}
          placeholder="Enter license key"
          style={styles.input}
        />

        <label>Mirror URL:</label>
        <input
          type="text"
          value={mirrorUrl}
          onChange={(e) => setMirrorUrl(e.target.value)}
          placeholder="e.g., s0.softaculous.com"
          style={styles.input}
        />

        {(kernel === 'xcp' || kernel === 'xenserver') && (
          <>
            <label>Repository Size (GB):</label>
            <input
              type="number"
              value={repoSize}
              onChange={(e) => setRepoSize(e.target.value)}
              placeholder="e.g., 100"
              style={styles.input}
            />
          </>
        )}

        <button onClick={generateCommand} style={styles.button}>
          Generate Command
        </button>
      </div>

      {generatedCommand && (
        <div style={styles.commandBox}>
          <div style={styles.commandHeader}>
            <span style={styles.filename}>Installation Command</span>
            <button onClick={copyToClipboard} style={styles.button}>
              Copy Command
            </button>
          </div>
          <pre style={styles.editor}>{generatedCommand}</pre>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '1rem',
    backgroundColor: '#1e1e1e',
    borderRadius: '4px',
    color: '#d4d4d4',
    fontFamily: 'monospace',
  },
  title: {
    textAlign: 'center',
    color: '#569cd6',
    marginBottom: '1.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '1rem',
  },
  input: {
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #3c3c3c',
    backgroundColor: '#252526',
    color: '#d4d4d4',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    margin: '10px 0',
  },
  checkbox: {
    width: '16px',
    height: '16px',
  },
  commandBox: {
    border: '1px solid #3c3c3c',
    borderRadius: '4px',
    marginTop: '1rem',
  },
  commandHeader: {
    backgroundColor: '#252526',
    padding: '0.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #3c3c3c',
  },
  filename: {
    color: '#9cdcfe',
  },
  editor: {
    backgroundColor: '#1e1e1e',
    padding: '1rem',
    whiteSpace: 'pre-wrap',
    minHeight: '50px',
    color: '#d4d4d4',
  },
  button: {
    backgroundColor: '#007acc',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    border: 'none',
  },
};

export default VirtualizorCommandGenerator;