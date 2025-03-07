import { useState } from "react";
import { Clipboard, FileText, Terminal, Code, Upload, Server } from "lucide-react";

const VlanConfigGenerator = () => {
  const [serverType, setServerType] = useState("centos7");
  const [vlanId, setVlanId] = useState("");
  const [interfaceName, setInterfaceName] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [netmask, setNetmask] = useState("");
  const [gateway, setGateway] = useState("");
  const [dnsServers, setDnsServers] = useState("");
  const [output, setOutput] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(null);

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showFeedback("Copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  const generateConfig = () => {
    if (!vlanId || !interfaceName || !ipAddress || !netmask || !gateway) {
      showFeedback("Please fill all required fields!");
      return;
    }

    let config = "";

    switch (serverType) {
      case "centos7":
        config = `# cat /etc/sysconfig/network-scripts/ifcfg-${interfaceName}.${vlanId}
DEVICE=${interfaceName}.${vlanId}
ONPARENT=yes
VLAN=yes
NM_CONTROLLED=no
BRIDGE=Vbr0

# cat /etc/sysconfig/network-scripts/ifcfg-Vbr0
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
        config = `# cat /etc/network/interfaces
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
        config = `# cat /etc/netplan/01-netcfg.yaml
network:
  version: 2
  renderer: networkd
  ethernets:
    ${interfaceName}:
      dhcp4: no
  bridges:
    Vbr${vlanId}:
      addresses:
        - ${ipAddress}/${netmask}
      interfaces: [${interfaceName}.${vlanId}]
      gateway4: ${gateway}
      nameservers:
        addresses:
          - ${dnsServers || "8.8.8.8"}
  vlans:
    ${interfaceName}.${vlanId}:
      id: ${vlanId}
      link: ${interfaceName}`;
        break;

      case "almalinux":
        config = `# nmcli connection add type vlan con-name ${interfaceName}.${vlanId} ifname ${interfaceName}.${vlanId} vlan.parent ${interfaceName} vlan.id ${vlanId}

# nmcli connection add type bridge con-name vlan${vlanId} ifname vlan${vlanId}

# nmcli connection modify vlan${vlanId} bridge.stp no

# nmcli connection modify vlan${vlanId} ipv4.addresses '${ipAddress}/${netmask}' ipv4.gateway '${gateway}' ipv4.dns '${dnsServers || "8.8.8.8"}' ipv4.method manual

# nmcli connection modify ${interfaceName}.${vlanId} master vlan${vlanId}

# nmcli connection modify vlan${vlanId} connection.autoconnect-slaves 1

# nmcli connection up vlan${vlanId}`;
        break;

      case "proxmox":
        config = `# cat /etc/network/interfaces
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

    setOutput(config);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6">
      <div className="max-w-8xl mx-auto flex flex-col h-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-xl mb-4 sm:mb-6 gap-4">
          <div className="flex items-center gap-3">
            <Server className="text-blue-400 h-8 w-8" />
            <h1 className="text-xl sm:text-2xl font-bold">VLAN Configuration Generator</h1>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4 sm:gap-6 flex-grow">
          {/* Left Panel - Form */}
          <div className="space-y-4 sm:space-y-6">
            {/* Server Type Selection */}
            <div className="bg-gray-800 p-4 sm:p-5 rounded-xl border border-blue-900/50">
              <h2 className="text-lg font-semibold mb-3 text-blue-400 flex items-center gap-2">
                <Code className="h-5 w-5" /> Server Type
              </h2>
              <select
                value={serverType}
                onChange={(e) => setServerType(e.target.value)}
                className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
              >
                <option value="centos7">CentOS 7.x</option>
                <option value="ubuntu16">Ubuntu 16 and lower (ifupdown)</option>
                <option value="ubuntu18">Ubuntu 18 and above (Netplan)</option>
                <option value="almalinux">AlmaLinux 8.x / 9.x</option>
                <option value="proxmox">Proxmox</option>
              </select>
            </div>

            {/* VLAN Configuration Form */}
            <div className="bg-gray-800 p-4 sm:p-5 rounded-xl border border-blue-900/50">
              <h2 className="text-lg font-semibold mb-3 text-blue-400 flex items-center gap-2">
                <Code className="h-5 w-5" /> VLAN Configuration
              </h2>
              <div className="space-y-3">
                <input
                  type="text"
                  value={vlanId}
                  onChange={(e) => setVlanId(e.target.value)}
                  className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
                  placeholder="VLAN ID (e.g., 192)"
                />
                <input
                  type="text"
                  value={interfaceName}
                  onChange={(e) => setInterfaceName(e.target.value)}
                  className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
                  placeholder="Interface Name (e.g., eth1)"
                />
                <input
                  type="text"
                  value={ipAddress}
                  onChange={(e) => setIpAddress(e.target.value)}
                  className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
                  placeholder="IP Address (e.g., 10.0.0.1)"
                />
                <input
                  type="text"
                  value={netmask}
                  onChange={(e) => setNetmask(e.target.value)}
                  className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
                  placeholder="Netmask (e.g., 255.255.255.0)"
                />
                <input
                  type="text"
                  value={gateway}
                  onChange={(e) => setGateway(e.target.value)}
                  className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
                  placeholder="Gateway (e.g., 10.0.0.254)"
                />
                <input
                  type="text"
                  value={dnsServers}
                  onChange={(e) => setDnsServers(e.target.value)}
                  className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm"
                  placeholder="DNS Servers (e.g., 8.8.8.8)"
                />
                <button
                  onClick={generateConfig}
                  className="w-full bg-blue-600/80 hover:bg-blue-600 p-2 rounded-lg text-sm"
                >
                  Generate Configuration
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Output */}
          <div className="bg-black p-4 sm:p-5 rounded-xl border-2 border-gray-700 flex flex-col h-[400px] sm:h-auto">
            <div className="flex items-center gap-3 mb-4 text-blue-400">
              <FileText className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Generated Configuration</h3>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 space-y-3">
              {output && (
                <div className="group relative">
                  <div className="flex items-center justify-between bg-gray-900/50 p-2 rounded-lg">
                    <code className="text-green-400 text-sm font-mono break-all">
                      {output}
                    </code>
                    <button
                      onClick={() => copyToClipboard(output)}
                      className="text-gray-400 hover:text-gray-200 ml-2 shrink-0"
                    >
                      <Clipboard className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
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