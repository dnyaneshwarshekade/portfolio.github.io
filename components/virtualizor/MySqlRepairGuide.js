import { useState } from "react";
import { Terminal, Clipboard, Database, AlertCircle, CheckCircle, LogIn, Wrench, Clock } from "lucide-react";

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
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center gap-4">
          <Database className="text-blue-400 h-8 w-8" />
          <h1 className="text-3xl font-bold">MySQL Table Repair Wizard</h1>
        </header>

        <div className="space-y-6">
          {/* Step 1: Run Cron Job */}
          <div className="bg-gray-800 p-6 rounded-xl border border-yellow-900/50">
            <h2 className="text-xl font-semibold mb-4 text-yellow-400">
              <Clock className="inline mr-2 h-5 w-5" />
              Initial Steps
            </h2>
            <button
              onClick={generateCronCommand}
              className="w-full bg-yellow-600 hover:bg-yellow-700 p-4 rounded-lg flex items-center justify-center gap-3 transition-all"
            >
              <Clock className="h-5 w-5" />
              <span>Run Cron Job</span>
            </button>
          </div>

          {/* Step 2: Repair DB */}
          <div className="bg-gray-800 p-6 rounded-xl border border-red-900/50">
            <h2 className="text-xl font-semibold mb-4 text-red-400">
              <Wrench className="inline mr-2 h-5 w-5" />
              Repair Database
            </h2>
            <button
              onClick={generateRepairDbCommand}
              className="w-full bg-red-600 hover:bg-red-700 p-4 rounded-lg flex items-center justify-center gap-3 transition-all"
            >
              <Wrench className="h-5 w-5" />
              <span>Run Repair DB</span>
            </button>
          </div>

          {/* Step 3 & 4: Get Password & Login */}
          <div className="bg-gray-800 p-6 rounded-xl border border-purple-900/50">
            <h2 className="text-xl font-semibold mb-4 text-purple-400">
              <Clipboard className="inline mr-2 h-5 w-5" />
              MySQL Access
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={generateDbPasswordCommand}
                className="bg-purple-600/30 hover:bg-purple-600/40 p-4 rounded-lg flex items-center gap-3 transition-all"
              >
                <Clipboard className="h-5 w-5 text-purple-300" />
                <span>Get Database Password</span>
              </button>

              <button
                onClick={generateLoginCommand}
                className="bg-blue-600/30 hover:bg-blue-600/40 p-4 rounded-lg flex items-center gap-3 transition-all"
              >
                <LogIn className="h-5 w-5 text-blue-300" />
                <span>Login to MySQL</span>
              </button>
            </div>
          </div>

          {/* Step 5: Table Repair */}
          <div className="bg-gray-800 p-6 rounded-xl border border-blue-900/50">
            <h2 className="text-xl font-semibold mb-4 text-blue-400">
              <AlertCircle className="inline mr-2 h-5 w-5" />
              Table Repair Process
            </h2>
            <label className="block text-sm font-medium">
              Enter Table Name
              <input
                type="text"
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                className="mt-1 block w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50"
                placeholder="e.g. tasks, storage_servers"
              />
            </label>
            <button
              onClick={generateTableRepairCommands}
              className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-lg flex items-center justify-center gap-3 transition-all mt-4"
              disabled={!tableName}
            >
              <CheckCircle className="h-5 w-5" />
              <span>Generate Repair Commands</span>
            </button>
          </div>

          {/* Terminal Output */}
          <div className="bg-black p-6 rounded-xl border-2 border-gray-700">
            <div className="flex items-center gap-3 mb-4 text-blue-400">
              <Terminal className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Terminal Commands</h3>
            </div>

            <div className="space-y-4 h-96 overflow-y-auto pr-2">
              {logs.map((log, index) => (
                <div key={index} className="group relative">
                  {log.instruction && <p className="text-gray-400 text-sm mb-1">{log.instruction}</p>}
                  <div className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
                    <code className="text-green-400 font-mono break-all">{log.command}</code>
                    <button onClick={() => copyCommand(index)} className="text-gray-400 hover:text-gray-200 ml-2">
                      <Clipboard className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {copyFeedback && <div className="fixed bottom-6 right-6 bg-gray-800 text-green-400 px-4 py-2 rounded-lg">{copyFeedback}</div>}
      </div>
    </div>
  );
};

export default MySqlRepairGuide;