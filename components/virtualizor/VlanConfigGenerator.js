import { useState } from "react";
import { Clipboard, FileText, Terminal, Code, Server, ChevronDown, ExternalLink, Book, Download, ToggleLeft, ToggleRight } from "lucide-react";

const VlanConfigGenerator = () => {
  const [serverType, setServerType] = useState("centos7");
  const [vlanId, setVlanId] = useState("");
  const [interfaceName, setInterfaceName] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [netmask, setNetmask] = useState("");
  const [gateway, setGateway] = useState("");
  const [dnsServers, setDnsServers] = useState("");
  const [ipv6Address, setIpv6Address] = useState("");
  const [ipv6Gateway, setIpv6Gateway] = useState("");
  const [macAddress, setMacAddress] = useState("");
  const [generatedConfig, setGeneratedConfig] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(null);
  const [usePrefix, setUsePrefix] = useState(false); // Toggle between netmask and prefix
  const [prefix, setPrefix] = useState(""); // CIDR prefix
  const [expandedAdvanced, setExpandedAdvanced] = useState(false); // Advanced options toggle
  const [useBond, setUseBond] = useState(false); // Toggle for bonded interface
  const [bondInterfaces, setBondInterfaces] = useState(""); // Bonded interfaces (e.g., eth0,eth1)

  // Convert netmask to prefix (CIDR)
  const netmaskToPrefix = (netmask) => {
    const parts = netmask.split(".").map(Number);
    if (parts.length !== 4) return "";
    return parts.reduce((acc, part) => acc + part.toString(2).replace(/0/g, "").length, 0);
  };

  // Handle netmask/prefix input change
  const handleNetmaskChange = (e) => {
    const value = e.target.value;
    setNetmask(value);
    if (usePrefix) {
      setPrefix(netmaskToPrefix(value));
    }
  };

  const handlePrefixChange = (e) => {
    const value = e.target.value;
    setPrefix(value);
    if (!usePrefix) {
      // Convert prefix to netmask (optional, if needed)
      // This is a placeholder; you can implement the logic if required.
    }
  };

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedConfig);
      showFeedback("Configuration copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy configuration!");
    }
  };

  const downloadConfig = () => {
    if (!generatedConfig) return;
    let filename = 'vlan-config';
    switch (serverType) {
      case 'centos7': filename = 'ifcfg-vlan'; break;
      case 'ubuntu16': filename = 'interfaces'; break;
      case 'ubuntu18': filename = '01-netcfg.yaml'; break;
      case 'almalinux': filename = 'nmcli-commands.txt'; break;
      case 'proxmox': filename = 'interfaces'; break;
      default: filename = 'vlan-config';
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

  const generateConfig = () => {
    if (!vlanId || !interfaceName || !ipAddress || (!netmask && !prefix) || !gateway) {
      showFeedback("Please fill all required fields!");
      return;
    }

    const cidr = usePrefix ? prefix : netmaskToPrefix(netmask);

    let config = "";

    switch (serverType) {
      case "centos7":
        config = `# /etc/sysconfig/network-scripts/ifcfg-${interfaceName}.${vlanId}
DEVICE=${interfaceName}.${vlanId}
ONPARENT=yes
VLAN=yes
NM_CONTROLLED=no
BRIDGE=Vbr0

# /etc/sysconfig/network-scripts/ifcfg-Vbr0
DEVICE=Vbr0
TYPE=Bridge
BOOTPROTO=static
IPADDR=${ipAddress}
NETMASK=${netmask}
ONBOOT=yes
GATEWAY=${gateway}
DNS1=${dnsServers || "8.8.8.8"}`;
        break;

      case "ubuntu16":
        config = `# /etc/network/interfaces
auto ${interfaceName}
iface ${interfaceName} inet static
    address ${ipAddress}
    netmask ${netmask}
    gateway ${gateway}

auto ${interfaceName}.${vlanId}
iface ${interfaceName}.${vlanId} inet manual

auto Vbr0
iface Vbr0 inet manual
    bridge_ports ${interfaceName}.${vlanId}
    bridge_stp off
    address ${ipAddress}
    netmask ${netmask}`;
        break;

      case "ubuntu18":
        const dnsList = dnsServers.split(",").map((dns) => dns.trim());
        const dnsYaml = `nameservers:
        addresses:
${dnsList.map((dns) => `          - ${dns}`).join("\n")}`;

        if (useBond) {
          const bondIfaces = bondInterfaces.split(",").map((iface) => iface.trim());
          config = `# /etc/netplan/01-netcfg.yaml
network:
  version: 2
  renderer: networkd
  bonds:
    bond0:
      interfaces:
${bondIfaces.map((iface) => `      - ${iface}`).join("\n")}
      parameters:
        lacp-rate: fast
        mode: 802.3ad
        transmit-hash-policy: layer2
  ethernets:
${bondIfaces.map((iface) => `    ${iface}: {}`).join("\n")}
  bridges:
    Vbr${vlanId}:
      addresses:
        - ${ipAddress}/${cidr}
      interfaces: [bond0.${vlanId}]
      gateway4: ${gateway}
      ${macAddress ? `macaddress: ${macAddress}` : ""}
      ${dnsYaml}
  vlans:
    bond0.${vlanId}:
      id: ${vlanId}
      link: bond0`;
        } else {
          config = `# /etc/netplan/01-netcfg.yaml
network:
  version: 2
  renderer: networkd
  ethernets:
    ${interfaceName}:
      dhcp4: no
  bridges:
    Vbr${vlanId}:
      addresses:
        - ${ipAddress}/${cidr}
      interfaces: [${interfaceName}.${vlanId}]
      gateway4: ${gateway}
      ${macAddress ? `macaddress: ${macAddress}` : ""}
      ${dnsYaml}
  vlans:
    ${interfaceName}.${vlanId}:
      id: ${vlanId}
      link: ${interfaceName}`;
        }
        break;

      case "almalinux":
        config = ` nmcli connection add type vlan con-name ${interfaceName}.${vlanId} ifname ${interfaceName}.${vlanId} vlan.parent ${interfaceName} vlan.id ${vlanId}

 nmcli connection add type bridge con-name vlan${vlanId} ifname vlan${vlanId}

 nmcli connection modify vlan${vlanId} bridge.stp no

 nmcli connection modify vlan${vlanId} ipv4.addresses '${ipAddress}/${cidr}' ipv4.gateway '${gateway}' ipv4.dns '${dnsServers || "8.8.8.8"}' ipv4.method manual

 nmcli connection modify ${interfaceName}.${vlanId} master vlan${vlanId}

 nmcli connection modify vlan${vlanId} connection.autoconnect-slaves 1

 nmcli connection up vlan${vlanId}`;
        break;

      case "proxmox":
        config = `# /etc/network/interfaces
auto ${interfaceName}
iface ${interfaceName} inet static
    address ${ipAddress}
    netmask ${netmask}
    gateway ${gateway}

auto ${interfaceName}.${vlanId}
iface ${interfaceName}.${vlanId} inet manual

auto Vbr0
iface Vbr0 inet manual
    bridge_ports ${interfaceName}.${vlanId}
    bridge_stp off
    address ${ipAddress}
    netmask ${netmask}`;
        break;

      default:
        config = "Invalid server type selected.";
    }

    setGeneratedConfig(config);
  };

  // Get instructions based on server type
  const getInstructions = () => {
    switch (serverType) {
      case "centos7":
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">CentOS 7 Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Save files to: <code className="text-green-400">/etc/sysconfig/network-scripts/</code></li>
              <li>Restart network: <code className="text-green-400">systemctl restart network</code></li>
            </ol>
          </div>
        );
      case "ubuntu16":
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">Ubuntu 16 Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Save to: <code className="text-green-400">/etc/network/interfaces</code></li>
              <li>Restart networking: <code className="text-green-400">systemctl restart networking</code></li>
            </ol>
          </div>
        );
      case "ubuntu18":
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">Ubuntu 18+ (Netplan) Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Save to: <code className="text-green-400">/etc/netplan/01-netcfg.yaml</code></li>
              <li>Apply configuration: <code className="text-green-400">sudo netplan apply</code></li>
              {useBond && <li>Ensure your network switch supports LACP bonding.</li>}
            </ol>
          </div>
        );
      case "almalinux":
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">AlmaLinux Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Run the generated commands as root.</li>
              <li>Verify configuration: <code className="text-green-400">nmcli connection show</code></li>
            </ol>
          </div>
        );
      case "proxmox":
        return (
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-blue-400">Proxmox Instructions</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Save to: <code className="text-green-400">/etc/network/interfaces</code></li>
              <li>Restart networking: <code className="text-green-400">systemctl restart networking</code></li>
            </ol>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-6 gap-4">
          <div className="flex items-center gap-3">
            <Server className="text-blue-400 h-8 w-8" />
            <h1 className="text-2xl font-bold">VLAN Configuration Generator</h1>
          </div>
          <a
            href="https://www.virtualizor.com/docs/admin/vlan/"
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
              {/* Server Type Selection */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Code className="h-4 w-4 text-blue-400" />
                  Server Type
                </label>
                <select
                  value={serverType}
                  onChange={(e) => setServerType(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="centos7">CentOS 7</option>
                  <option value="ubuntu16">Ubuntu 16 and lower (ifupdown)</option>
                  <option value="ubuntu18">Ubuntu 18 and above (Netplan)</option>
                  <option value="almalinux">AlmaLinux 8.x/9.x</option>
                  <option value="proxmox">Proxmox</option>
                </select>
              </div>

              {/* VLAN Configuration */}
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-blue-400" />
                  VLAN Configuration
                </label>
                <input
                  type="text"
                  value={vlanId}
                  onChange={(e) => setVlanId(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                  placeholder="VLAN ID (e.g., 192)"
                />
                <input
                  type="text"
                  value={interfaceName}
                  onChange={(e) => setInterfaceName(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm mt-3"
                  placeholder="Interface Name (e.g., eth1)"
                />
              </div>

              {/* IP Address, Gateway, and Netmask/Prefix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">IP Address</label>
                  <input
                    type="text"
                    value={ipAddress}
                    onChange={(e) => setIpAddress(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                    placeholder="e.g., 192.168.1.10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Gateway</label>
                  <input
                    type="text"
                    value={gateway}
                    onChange={(e) => setGateway(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                    placeholder="e.g., 192.168.1.1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    {usePrefix ? "Prefix (CIDR)" : "Netmask"}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={usePrefix ? prefix : netmask}
                      onChange={usePrefix ? handlePrefixChange : handleNetmaskChange}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                      placeholder={usePrefix ? "e.g., /24" : "e.g., 255.255.255.0"}
                    />
                    <button
                      onClick={() => setUsePrefix(!usePrefix)}
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      {usePrefix ? <ToggleLeft className="h-5 w-5" /> : <ToggleRight className="h-5 w-5" />}
                    </button>
                  </div>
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
                  placeholder="e.g., 8.8.8.8, 8.8.4.4"
                />
              </div>

              {/* Advanced Options */}
              <div className="border-t border-gray-700 pt-4">
                <button
                  onClick={() => setExpandedAdvanced(!expandedAdvanced)}
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 w-full"
                >
                  <ChevronDown className={`transition-transform ${expandedAdvanced ? "rotate-180" : ""}`} />
                  <span>Advanced Configuration</span>
                </button>

                {expandedAdvanced && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">IPv6 Address</label>
                      <input
                        type="text"
                        value={ipv6Address}
                        onChange={(e) => setIpv6Address(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                        placeholder="e.g., 2001:db8::1/64"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">IPv6 Gateway</label>
                      <input
                        type="text"
                        value={ipv6Gateway}
                        onChange={(e) => setIpv6Gateway(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                        placeholder="e.g., 2001:db8::ffff"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">MAC Address</label>
                      <input
                        type="text"
                        value={macAddress}
                        onChange={(e) => setMacAddress(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                        placeholder="e.g., 00:16:3e:7f:ae:93"
                      />
                    </div>
                    {serverType === "ubuntu18" && (
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={useBond}
                          onChange={(e) => setUseBond(e.target.checked)}
                          className="w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded"
                        />
                        <label className="text-sm">Use Bonded Interface</label>
                      </div>
                    )}
                    {useBond && (
                      <div>
                        <label className="block text-sm font-medium mb-2">Bond Interfaces</label>
                        <input
                          type="text"
                          value={bondInterfaces}
                          onChange={(e) => setBondInterfaces(e.target.value)}
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-sm"
                          placeholder="e.g., eth0,eth1"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Generate Button */}
              <button
                onClick={generateConfig}
                className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                Generate VLAN Configuration
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="bg-gray-800 p-6 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-400" />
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

            {/* Configuration Output */}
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

            {/* Instructions Card */}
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

        {/* Copy Feedback */}
        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div>
  );
};

export default VlanConfigGenerator;