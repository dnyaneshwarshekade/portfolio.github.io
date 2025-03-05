import { useState } from 'react';
import { Clipboard, ClipboardCheck, Replace, ArrowLeftRight, X, Search, ListChecks } from 'lucide-react';

export default function TextCompareEditor() {
  const [leftText, setLeftText] = useState('');
  const [rightText, setRightText] = useState('');
  const [findText, setFindText] = useState('');
  const [copied, setCopied] = useState({ left: false, right: false });
  const [diffMode, setDiffMode] = useState(false);

  // Text manipulation functions
  const copyToClipboard = (text, side) => {
    navigator.clipboard.writeText(text);
    setCopied({ ...copied, [side]: true });
    setTimeout(() => setCopied({ ...copied, [side]: false }), 2000);
  };

  const clearText = (side) => {
    side === 'left' ? setLeftText('') : setRightText('');
  };

  const swapTexts = () => {
    [setLeftText, setRightText] = [setRightText, setLeftText]([rightText, leftText]);
  };

  // Difference highlighting logic
  const highlightDifferences = (text, compareText) => {
    if (!diffMode) return text;
    
    return text.split('\n').map((line, index) => {
      const compareLine = compareText.split('\n')[index] || '';
      const isDifferent = line !== compareLine;
      
      return (
        <div 
          key={index}
          className={isDifferent ? 'bg-yellow-900/30' : ''}
        >
          {line}
          {isDifferent && <span className="text-red-400 ml-2">← Difference</span>}
        </div>
      );
    });
  };

  // Find and replace functionality
  const handleReplace = () => {
    if (!findText) return;
    const regex = new RegExp(findText, 'gi');
    setLeftText(leftText.replace(regex, ''));
    setRightText(rightText.replace(regex, ''));
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-gray-200">
      {/* Control Bar */}
      <div className="p-4 bg-gray-800 flex items-center gap-4">
        <button
          onClick={() => setDiffMode(!diffMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
            diffMode ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          <ListChecks size={18} />
          {diffMode ? 'Disable' : 'Enable'} Diff Mode
        </button>
        
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <input
            type="text"
            placeholder="Find text..."
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            className="w-full p-2 bg-gray-700 rounded-lg"
          />
          <button
            onClick={handleReplace}
            className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 flex items-center gap-2"
          >
            <Replace size={18} />
            Replace All
          </button>
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Editor */}
        <div className="flex-1 flex flex-col border-r border-gray-700">
          <div className="p-2 bg-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => copyToClipboard(leftText, 'left')}
                className="p-2 hover:bg-gray-700 rounded-lg"
              >
                {copied.left ? <ClipboardCheck size={18} /> : <Clipboard size={18} />}
              </button>
              <button
                onClick={() => clearText('left')}
                className="p-2 hover:bg-gray-700 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>
            <span className="text-sm text-gray-400">Editor 1</span>
          </div>
          <textarea
            value={leftText}
            onChange={(e) => setLeftText(e.target.value)}
            className={`flex-1 p-4 bg-gray-800 resize-none outline-none ${
              diffMode ? 'hidden' : 'block'
            }`}
            placeholder="Enter or paste text here..."
          />
          <div className={`flex-1 p-4 overflow-auto ${diffMode ? 'block' : 'hidden'}`}>
            {highlightDifferences(leftText, rightText)}
          </div>
        </div>

        {/* Right Editor */}
        <div className="flex-1 flex flex-col">
          <div className="p-2 bg-gray-800 flex items-center justify-between">
            <span className="text-sm text-gray-400">Editor 2</span>
            <div className="flex items-center gap-2">
              <button
                onClick={swapTexts}
                className="p-2 hover:bg-gray-700 rounded-lg"
              >
                <ArrowLeftRight size={18} />
              </button>
              <button
                onClick={() => copyToClipboard(rightText, 'right')}
                className="p-2 hover:bg-gray-700 rounded-lg"
              >
                {copied.right ? <ClipboardCheck size={18} /> : <Clipboard size={18} />}
              </button>
              <button
                onClick={() => clearText('right')}
                className="p-2 hover:bg-gray-700 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <textarea
            value={rightText}
            onChange={(e) => setRightText(e.target.value)}
            className={`flex-1 p-4 bg-gray-800 resize-none outline-none ${
              diffMode ? 'hidden' : 'block'
            }`}
            placeholder="Enter or paste text here..."
          />
          <div className={`flex-1 p-4 overflow-auto ${diffMode ? 'block' : 'hidden'}`}>
            {highlightDifferences(rightText, leftText)}
          </div>
        </div>
      </div>

      {/* Statistics Bar */}
      <div className="p-2 bg-gray-800 flex items-center justify-between text-sm">
        <div className="flex gap-4">
          <span>Chars Left: {leftText.length}</span>
          <span>Chars Right: {rightText.length}</span>
          <span>Differences: {
            leftText.split('\n').filter((line, index) => line !== rightText.split('\n')[index]).length
          }</span>
        </div>
        <div className="flex gap-4">
          <span>Words Left: {leftText.trim().split(/\s+/).length}</span>
          <span>Words Right: {rightText.trim().split(/\s+/).length}</span>
        </div>
      </div>
    </div>
  );
}