import { useState } from "react";
import { Terminal, Clipboard, Database, AlertCircle, CheckCircle, KeyRound, LogIn } from "lucide-react";

const MySqlRepairGuide = () => {
  const [tableName, setTableName] = useState("");
  const [logs, setLogs] = useState([]);

  const addLog = (instruction, command) => {
    setLogs((prevLogs) => [...prevLogs, { instruction, command, copied: false }]);
  };

  const copyCommand = (index) => {
    navigator.clipboard.writeText(logs[index].command);
    setLogs((prevLogs) =>
      prevLogs.map((log, i) => (i === index ? { ...log, copied: true } : log))
    );
    setTimeout(() => {
      setLogs((prevLogs) =>
        prevLogs.map((log, i) => (i === index ? { ...log, copied: false } : log))
      );
    }, 1000);
  };

  const generateDbPasswordCommand = () => {
    setLogs([]);
    addLog("Step 1: Get database password", `grep dbpass /usr/local/virtualizor/universal.php`);
  };

  const generateLoginCommand = () => {
    addLog("Step 2: Login to MySQL", `/usr/local/emps/bin/mysql -u root -p virtualizor`);
  };

  const generateTableRepairCommands = () => {
    if (!tableName) return;
    addLog("Step 3: Check table files", `ls -lha /usr/local/emps/var/mysql/virtualizor/${tableName}.*`);
    addLog("Step 4: If TMD file is missing, create missing files", `touch /usr/local/emps/var/mysql/virtualizor/${tableName}.MYD`);
    addLog("", `touch /usr/local/emps/var/mysql/virtualizor/${tableName}.MYI`);
    addLog("", `chown mysql:mysql /usr/local/emps/var/mysql/virtualizor/${tableName}.MY*`);
    addLog("Step 5: Repair table in MySQL", `REPAIR TABLE \`${tableName}\` USE_FRM;`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
          <Database className="text-blue-400" /> MySQL Table Repair Wizard
        </h1>

        <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700 space-y-4">
          {/* Step 1: Get DB Password */}
          <button
            onClick={generateDbPasswordCommand}
            className="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded-md flex items-center justify-center gap-2"
          >
            <KeyRound className="h-5 w-5" /> Get DB Password
          </button>

          {/* Step 2: Login to MySQL */}
          <button
            onClick={generateLoginCommand}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-md flex items-center justify-center gap-2"
          >
            <LogIn className="h-5 w-5" /> Login to MySQL
          </button>

          {/* Step 3: Check & Repair Table */}
          <label className="block text-sm font-medium">
            **Enter Table Name**
            <input
              type="text"
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
              className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white"
              placeholder="e.g. tasks, storage_servers"
            />
          </label>

          <button
            onClick={generateTableRepairCommands}
            className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-md flex items-center justify-center gap-2"
          >
            <CheckCircle className="h-5 w-5" /> Check & Repair Table
          </button>

          {/* Terminal Output */}
          <div className="mt-6 bg-black p-4 rounded-md text-sm font-mono text-green-400 border border-gray-700 overflow-y-auto max-h-72">
            <h3 className="text-blue-400 mb-2 flex items-center gap-2">
              <Terminal className="h-5 w-5" /> Terminal Output:
            </h3>
            {logs.length === 0 ? (
              <p className="text-gray-400">No commands executed yet.</p>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="py-2">
                  {log.instruction && <p className="text-gray-300">{log.instruction}</p>}
                  <div className="flex items-center justify-between">
                    <span className="bg-gray-800 p-2 rounded-md text-white">{log.command}</span>
                    <button
                      onClick={() => copyCommand(index)}
                      className="text-gray-400 hover:text-gray-200 ml-2"
                    >
                      {log.copied ? "✅ Copied" : <Clipboard className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MySqlRepairGuide;