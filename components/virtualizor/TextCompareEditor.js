import { useState, useCallback, useEffect } from 'react';
import {
  Clipboard,
  ClipboardCheck,
  Replace,
  ArrowLeftRight,
  X,
  ListChecks,
} from 'lucide-react';

// localStorage keys
const STORAGE_KEYS = {
  LEFT_TEXT: 'compareEditorLeftText',
  RIGHT_TEXT: 'compareEditorRightText'
};

export default function TextCompareEditor() {
  const [leftText, setLeftText] = useState(() => 
    localStorage.getItem(STORAGE_KEYS.LEFT_TEXT) || ''
  );
  const [rightText, setRightText] = useState(() => 
    localStorage.getItem(STORAGE_KEYS.RIGHT_TEXT) || ''
  );
  const [findText, setFindText] = useState('');
  const [copied, setCopied] = useState({ left: false, right: false });
  const [diffMode, setDiffMode] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEFT_TEXT, leftText);
  }, [leftText]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RIGHT_TEXT, rightText);
  }, [rightText]);

  const copyToClipboard = useCallback((text, side) => {
    navigator.clipboard.writeText(text);
    setCopied((prev) => ({ ...prev, [side]: true }));
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setCopied({ left: false, right: false }), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const clearText = useCallback((side) => {
    if (side === 'left') {
      setLeftText('');
      localStorage.removeItem(STORAGE_KEYS.LEFT_TEXT);
    } else {
      setRightText('');
      localStorage.removeItem(STORAGE_KEYS.RIGHT_TEXT);
    }
  }, []);

  const swapTexts = useCallback(() => {
    const temp = rightText;
    setRightText(leftText);
    setLeftText(temp);
  }, [leftText, rightText]);

  const highlightDifferences = (text, compareText) => {
    return text.split('\n').map((line, index) => {
      const compareLine = compareText.split('\n')[index] || '';
      const isDifferent = line !== compareLine;

      return (
        <div
          key={index}
          className={`relative ${isDifferent ? 'pl-3 border-l-2 border-blue-500' : ''}`}
        >
          {line.split('').map((char, charIndex) => {
            const compareChar = compareLine[charIndex] || '';
            return (
              <span
                key={charIndex}
                className={char !== compareChar ? 'text-red-400' : ''}
              >
                {char}
              </span>
            );
          })}
        </div>
      );
    });
  };

  const handleReplace = useCallback(() => {
    if (!findText) return;
    const regex = new RegExp(findText, 'gi');
    setLeftText(leftText.replace(regex, ''));
    setRightText(rightText.replace(regex, ''));
  }, [findText, leftText, rightText]);

  const computeDifferences = () => {
    return leftText.split('\n').filter((line, index) => line !== rightText.split('\n')[index]).length;
  };

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e] text-[#d4d4d4]">
      <div className="p-3 bg-[#252526] flex items-center gap-4 border-b border-[#3c3c3c]">
        <ActionButton onClick={() => setDiffMode(!diffMode)} active={diffMode}>
          <ListChecks size={16} className="text-[#569cd6]" />
          <span className={diffMode ? 'text-[#569cd6]' : ''}>
            {diffMode ? 'Disable' : 'Enable'} Diff
          </span>
        </ActionButton>

        <div className="flex items-center gap-2 flex-1 max-w-md">
          <input
            type="text"
            placeholder="Find..."
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            className="w-full px-3 py-1.5 bg-[#333333] rounded border border-[#3c3c3c] text-sm focus:outline-none focus:border-[#007acc]"
          />
          <ActionButton onClick={handleReplace}>
            <Replace size={16} />
            <span>Replace</span>
          </ActionButton>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {['left', 'right'].map((side) => (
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

      <div className="p-2 bg-[#007acc] flex items-center justify-between text-sm text-white">
        <div className="flex gap-4">
          <span>Left: {leftText.length} chars</span>
          <span>Right: {rightText.length} chars</span>
          <span className="text-[#ffd700]">{computeDifferences()} differences</span>
        </div>
        <div className="flex gap-4">
          <span>Words: {leftText.trim().split(/\s+/).length} | {rightText.trim().split(/\s+/).length}</span>
        </div>
      </div>
    </div>
  );
}

const ActionButton = ({ onClick, children, active, ...rest }) => (
  <button
    {...rest}
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm ${
      active ? 'bg-[#094771] text-white' : 'bg-[#2d2d2d] hover:bg-[#3c3c3c] text-[#cccccc]'
    } transition-colors`}
  >
    {children}
  </button>
);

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
  <div className="flex-1 flex flex-col border-r border-[#3c3c3c]">
    <div className="p-2 bg-[#252526] flex items-center justify-between border-b border-[#3c3c3c]">
      <div className="flex items-center gap-2">
        {side === 'right' && (
          <ActionButton onClick={swapTexts}>
            <ArrowLeftRight size={16} />
          </ActionButton>
        )}
        <ActionButton onClick={() => copyToClipboard(text, side)}>
          {copied ? <ClipboardCheck size={16} /> : <Clipboard size={16} />}
        </ActionButton>
        <ActionButton onClick={() => clearText(side)}>
          <X size={16} />
        </ActionButton>
      </div>
      <span className="text-sm text-[#858585] font-medium">
        {side === 'left' ? 'ORIGINAL' : 'MODIFIED'}
      </span>
    </div>

    <textarea
      value={text}
      onChange={(e) => setText(e.target.value)}
      className={`flex-1 p-4 bg-[#1e1e1e] resize-none outline-none font-mono text-sm ${
        diffMode ? 'hidden' : 'block'
      }`}
      placeholder="Enter or paste text here..."
    />

    <div className={`flex-1 p-4 overflow-auto font-mono text-sm ${diffMode ? 'block' : 'hidden'} bg-[#1e1e1e]`}>
      {highlightDifferences(text, otherText)}
    </div>
  </div>
);