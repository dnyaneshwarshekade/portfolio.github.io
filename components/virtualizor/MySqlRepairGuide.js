import { useState } from "react";
import { Terminal, Clipboard, Database, AlertCircle, CheckCircle, LogIn, Wrench, Clock, Book, ExternalLink, ExclamationTriangle } from "lucide-react";

const MySqlRepairGuide = () => {
  const [tableName, setTableName] = useState("");
  const [logs, setLogs] = useState([]);
  const [copyFeedback, setCopyFeedback] = useState(null);

  const addLog = (instruction, command) => {
    setLogs((prevLogs) => [...prevLogs, { instruction, command, copied: false }]);
  };

  const showFeedback = (message) => {
    setCopyFeedback(message);
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const copyCommand = async (index) => {
    try {
      await navigator.clipboard.writeText(logs[index].command);
      setLogs(prev =>
        prev.map((log, i) => (i === index ? { ...log, copied: true } : log))
      );
      showFeedback("Command copied to clipboard!");
    } catch (err) {
      showFeedback("Failed to copy!");
    }
  };

  const generateCronCommand = () => {
    setLogs([]);
    addLog("Step 1: Execute Cron Job", `/usr/local/emps/bin/php /usr/local/virtualizor/scripts/cronh.php`);
  };

  const generateRepairDbCommand = () => {
    addLog("Step 2: Run Repair DB Command", `/usr/local/emps/bin/php /usr/local/virtualizor/scripts/repair_db.php`);
  };

  const generateDbPasswordCommand = () => {
    addLog("Step 3: Get Database Password", `grep dbpass /usr/local/virtualizor/universal.php`);
  };

  const generateLoginCommand = () => {
    addLog("Step 4: Login to MySQL", `/usr/local/emps/bin/mysql -u root -p virtualizor`);
  };

  const generateTableRepairCommands = () => {
    if (!tableName) return;
    addLog("Step 5: Check table files", `ls -lha /usr/local/emps/var/mysql/virtualizor/${tableName}.*`);
    addLog("Step 6: Create missing files", `touch /usr/local/emps/var/mysql/virtualizor/${tableName}.MYD`);
    addLog("", `touch /usr/local/emps/var/mysql/virtualizor/${tableName}.MYI`);
    addLog("Step 7: Set permissions", `chown mysql:mysql /usr/local/emps/var/mysql/virtualizor/${tableName}.MY*`);
    addLog("Step 8: Repair table in MySQL", `REPAIR TABLE \`${tableName}\` USE_FRM;`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col h-screen">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 rounded-lg shadow-md w-full">
          {/* Left: Icon & Title */}
          <div className="flex items-center gap-3">
            <Database className="text-blue-400 h-8 w-8" />
            <h1 className="text-xl md:text-2xl font-semibold text-white text-center md:text-left">
              MySQL Table Repair Wizard
            </h1>
          </div>

          {/* Right: Official Docs Link */}
          <a
            href="https://www.virtualizor.com/docs/admin/repair-database/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-500 text-sm font-medium transition duration-200 mt-3 md:mt-0"
          >
            <Book className="h-4 w-4" />
            Official Docs
            <ExternalLink className="h-4 w-4" />
          </a>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 flex-grow">
          {/* Left Panel - Controls */}
          <div className="grid grid-rows-[auto_auto_auto_1fr] gap-6">
            {/* Initial Steps */}
            <div className="bg-gray-800 p-5 rounded-xl border border-yellow-900/50">
              <h2 className="text-lg font-semibold mb-3 text-yellow-400 flex items-center gap-2">
                <Clock className="h-5 w-5" /> Initial Steps
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={generateCronCommand}
                  className="bg-yellow-600/80 hover:bg-yellow-600 p-3 rounded-lg flex items-center gap-2 text-sm"
                >
                  <Clock className="h-4 w-4" />
                  Run Cron Job
                </button>
                <button
                  onClick={generateRepairDbCommand}
                  className="bg-red-600/80 hover:bg-red-600 p-3 rounded-lg flex items-center gap-2 text-sm"
                >
                  <Wrench className="h-4 w-4" />
                  Repair Database
                </button>
              </div>
            </div>

            {/* MySQL Access */}
            <div className="bg-gray-800 p-5 rounded-xl border border-purple-900/50">
              <h2 className="text-lg font-semibold mb-3 text-purple-400 flex items-center gap-2">
                <Clipboard className="h-5 w-5" /> MySQL Access
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={generateDbPasswordCommand}
                  className="bg-purple-600/30 hover:bg-purple-600/40 p-3 rounded-lg flex items-center gap-2 text-sm"
                >
                  <Clipboard className="h-4 w-4" />
                  Get Password
                </button>
                <button
                  onClick={generateLoginCommand}
                  className="bg-blue-600/30 hover:bg-blue-600/40 p-3 rounded-lg flex items-center gap-2 text-sm"
                >
                  <LogIn className="h-4 w-4" />
                  MySQL Login
                </button>
              </div>
            </div>

            {/* Table Repair Input */}
            <div className="bg-gray-800 p-5 rounded-xl border border-blue-900/50">
              <h2 className="text-lg font-semibold mb-3 text-blue-400 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" /> Table Repair
              </h2>
              <input
                type="text"
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-2 text-sm mb-3"
                placeholder="Enter table name"
              />
              <button
                onClick={generateTableRepairCommands}
                className="w-full bg-blue-600/80 hover:bg-blue-600 p-2 rounded-lg text-sm"
                disabled={!tableName}
              >
                Generate Repair Commands
              </button>
              <div className="bg-gray-800 p-5 rounded-xl border border-green-900/50 mt-auto">
                <h2 className="text-lg font-semibold mb-2 text-green-400 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" /> System Status
                </h2>
                <div className="text-sm text-gray-400">
                  <p>• MySQL Service: <span className="text-green-400">Running</span></p>
                  <p>• Disk Space: <span className="text-red-400">0 GB Free</span> <span className="text-gray-500"># check with command <code className="bg-gray-700 px-1 rounded">df -h</code></span></p>
                  <p>• Last Repair: 2 hours ago</p>
                </div>

                {/* Warning message & guide when disk is full */}
                <div className="mt-4 p-3 rounded-lg border border-red-500 bg-red-900/20 text-red-400 text-sm">
                  <h3 className="font-semibold flex items-center gap-2">
                    <ExclamationTriangle className="h-5 w-5" /> Warning: Disk Space Full!
                  </h3>
                  <p className="mt-1">
                    Your disk is full, which may prevent you from logging into the panel. Free up space by running:
                  </p>
                  <ul className="mt-2 list-disc pl-5 text-gray-300">
                    <li>Delete old logs: <code className="bg-gray-700 px-1 rounded">rm -rf /var/log/*.log</code></li>
                    <li>Clear unused packages: <code className="bg-gray-700 px-1 rounded">apt autoremove</code></li>
                    <li>Find and remove large files: <code className="bg-gray-700 px-1 rounded">du -sh /* | sort -h</code></li>
                    <li>Delete old backups: <code className="bg-gray-700 px-1 rounded">rm -rf /backups/*</code></li>
                  </ul>
                  <p className="mt-2">
                    After freeing up space, restart the panel: <code className="bg-gray-700 px-1 rounded">service virtualizor restart</code>
                  </p>
                </div>
              </div>
            </div>
          </div>




          {/* Right Panel - Terminal */}
          <div className="bg-black p-5 rounded-xl border-2 border-gray-700 flex flex-col h-[500px]"> {/* Added fixed height */}
            <div className="flex items-center gap-3 mb-4 text-blue-400">
              <Terminal className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Terminal Commands</h3>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 space-y-3"> {/* This will now scroll */}
              {logs.map((log, index) => (
                <div key={index} className="group relative">
                  {log.instruction && (
                    <p className="text-gray-400 text-xs mb-1">{log.instruction}</p>
                  )}
                  <div className="flex items-center justify-between bg-gray-900/50 p-2 rounded-lg">
                    <code className="text-green-400 text-sm font-mono break-all">
                      {log.command}
                    </code>
                    <button
                      onClick={() => copyCommand(index)}
                      className="text-gray-400 hover:text-gray-200 ml-2 shrink-0"
                    >
                      <Clipboard className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {copyFeedback && (
          <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">
            {copyFeedback}
          </div>
        )}
      </div>
    </div >
  );
};
export default MySqlRepairGuide;