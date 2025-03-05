import { useState, useCallback, useEffect } from 'react';
import {
  Clipboard,
  ClipboardCheck,
  Replace,
  ArrowLeftRight,
  X,
  ListChecks,
} from 'lucide-react';

export default function TextCompareEditor() {
  const [leftText, setLeftText] = useState('');
  const [rightText, setRightText] = useState('');
  const [findText, setFindText] = useState('');
  const [copied, setCopied] = useState({ left: false, right: false });
  const [diffMode, setDiffMode] = useState(false);

  // Clipboard Copy Handler
  const copyToClipboard = useCallback((text, side) => {
    navigator.clipboard.writeText(text);
    setCopied((prev) => ({ ...prev, [side]: true }));
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setCopied({ left: false, right: false }), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  // Text Clear Handler
  const clearText = useCallback((side) => {
    side === 'left' ? setLeftText('') : setRightText('');
  }, []);

  // Swap Text Handler
  const swapTexts = useCallback(() => {
    setLeftText(rightText);
    setRightText(leftText);
  }, [leftText, rightText]);

  // Highlight Differences
  const highlightDifferences = (text, compareText) => {
    return text.split('\n').map((line, index) => {
      const compareLine = compareText.split('\n')[index] || '';
      const isDifferent = line !== compareLine;

      return (
        <div key={index} className={isDifferent ? 'bg-yellow-900/30 p-1' : ''}>
          {line} {isDifferent && <span className="text-red-400 ml-2">← Diff</span>}
        </div>
      );
    });
  };

  // Find & Replace Handler
  const handleReplace = useCallback(() => {
    if (!findText) return;
    const regex = new RegExp(findText, 'gi');
    setLeftText(leftText.replace(regex, ''));
    setRightText(rightText.replace(regex, ''));
  }, [findText, leftText, rightText]);

  // Compute Differences
  const computeDifferences = () => {
    return leftText.split('\n').filter((line, index) => line !== rightText.split('\n')[index]).length;
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-gray-200">
      {/* Control Bar */}
      <div className="p-4 bg-gray-800 flex items-center gap-4">
        <ActionButton onClick={() => setDiffMode(!diffMode)} active={diffMode}>
          <ListChecks size={18} /> {diffMode ? 'Disable' : 'Enable'} Diff
        </ActionButton>

        <div className="flex items-center gap-2 flex-1 max-w-md">
          <input
            type="text"
            placeholder="Find text..."
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            className="w-full p-2 bg-gray-700 rounded-lg"
          />
          <ActionButton onClick={handleReplace}>
            <Replace size={18} /> Replace All
          </ActionButton>
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex flex-1 overflow-hidden">
        {['left', 'right'].map((side, idx) => (
          <EditorPane
            key={side}
            side={side}
            text={side === 'left' ? leftText : rightText}
            setText={side === 'left' ? setLeftText : setRightText}
            copyToClipboard={copyToClipboard}
            copied={copied[side]}
            clearText={clearText}
            swapTexts={side === 'right' ? swapTexts : null}
            diffMode={diffMode}
            highlightDifferences={highlightDifferences}
            otherText={side === 'left' ? rightText : leftText}
          />
        ))}
      </div>

      {/* Statistics Bar */}
      <div className="p-2 bg-gray-800 flex items-center justify-between text-sm">
        <div className="flex gap-4">
          <span>Chars Left: {leftText.length}</span>
          <span>Chars Right: {rightText.length}</span>
          <span>Differences: {computeDifferences()}</span>
        </div>
        <div className="flex gap-4">
          <span>Words Left: {leftText.trim().split(/\s+/).length}</span>
          <span>Words Right: {rightText.trim().split(/\s+/).length}</span>
        </div>
      </div>
    </div>
  );
}

// Reusable Button Component
const ActionButton = ({ onClick, children, active }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
      active ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
    }`}
  >
    {children}
  </button>
);

// Reusable Editor Pane Component
const EditorPane = ({
  side,
  text,
  setText,
  copyToClipboard,
  copied,
  clearText,
  swapTexts,
  diffMode,
  highlightDifferences,
  otherText,
}) => (
  <div className="flex-1 flex flex-col border-r border-gray-700">
    <div className="p-2 bg-gray-800 flex items-center justify-between">
      {side === 'left' ? (
        <div className="flex items-center gap-2">
          <ActionButton onClick={() => copyToClipboard(text, side)}>
            {copied ? <ClipboardCheck size={18} /> : <Clipboard size={18} />}
          </ActionButton>
          <ActionButton onClick={() => clearText(side)}>
            <X size={18} />
          </ActionButton>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <ActionButton onClick={swapTexts}>
            <ArrowLeftRight size={18} />
          </ActionButton>
          <ActionButton onClick={() => copyToClipboard(text, side)}>
            {copied ? <ClipboardCheck size={18} /> : <Clipboard size={18} />}
          </ActionButton>
          <ActionButton onClick={() => clearText(side)}>
            <X size={18} />
          </ActionButton>
        </div>
      )}
      <span className="text-sm text-gray-400">Editor {side === 'left' ? '1' : '2'}</span>
    </div>

    <textarea
      value={text}
      onChange={(e) => setText(e.target.value)}
      className={`flex-1 p-4 bg-gray-800 resize-none outline-none ${
        diffMode ? 'hidden' : 'block'
      }`}
      placeholder="Enter or paste text here..."
    />

    <div className={`flex-1 p-4 overflow-auto ${diffMode ? 'block' : 'hidden'}`}>
      {highlightDifferences(text, otherText)}
    </div>
  </div>
);