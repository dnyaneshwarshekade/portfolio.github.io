import { useState, useCallback, useEffect, useRef } from 'react';
import {
  Clipboard,
  ClipboardCheck,
  Replace,
  ArrowLeftRight,
  X,
  ListChecks,
  WrapText,
  ZoomIn,
  ZoomOut,
  Undo,
  Redo,
  Sun,
  Moon,
  ArrowLeft,
  ArrowRight,
  Copy,
  Download,
} from 'lucide-react';
import { diffWords, diffLines, diffChars } from 'diff';

// localStorage keys
const STORAGE_KEYS = {
  LEFT_TEXT: 'compareEditorLeftText',
  RIGHT_TEXT: 'compareEditorRightText',
  THEME: 'compareEditorTheme',
  WORD_WRAP: 'compareEditorWordWrap',
  CASE_SENSITIVE: 'compareEditorCaseSensitive',
  SESSION: 'compareEditorSession',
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
  const [caseSensitive, setCaseSensitive] = useState(() => 
    localStorage.getItem(STORAGE_KEYS.CASE_SENSITIVE) === 'true'
  );
  const [wordWrap, setWordWrap] = useState(() => 
    localStorage.getItem(STORAGE_KEYS.WORD_WRAP) === 'true'
  );
  const [theme, setTheme] = useState(() => 
    localStorage.getItem(STORAGE_KEYS.THEME) || 'dark'
  );
  const [zoomLevel, setZoomLevel] = useState(100);
  const [undoStack, setUndoStack] = useState({ left: [], right: [] });
  const [redoStack, setRedoStack] = useState({ left: [], right: [] });
  const [currentDiffIndex, setCurrentDiffIndex] = useState(0);
  const [paneWidth, setPaneWidth] = useState('50%');

  const leftTextRef = useRef(leftText);
  const rightTextRef = useRef(rightText);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEFT_TEXT, leftText);
  }, [leftText]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RIGHT_TEXT, rightText);
  }, [rightText]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WORD_WRAP, wordWrap);
  }, [wordWrap]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CASE_SENSITIVE, caseSensitive);
  }, [caseSensitive]);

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
    const differences = diffLines(text, compareText);

    return differences.map((part, index) => {
      const { added, removed, value } = part;
      const className = added ? 'bg-green-500/20' : removed ? 'bg-red-500/20' : '';

      return (
        <div key={index} id={`diff-${index}`} className={`${className} p-1`}>
          {value.split('\n').map((line, lineIndex) => (
            <div key={lineIndex} className="flex">
              {diffChars(line, compareText.split('\n')[lineIndex] || '').map((char, charIndex) => (
                <span
                  key={charIndex}
                  className={char.added ? 'bg-green-500/50' : char.removed ? 'bg-red-500/50' : ''}
                >
                  {char.value}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    });
  };

  const handleReplace = useCallback(() => {
    if (!findText) return;
    const regex = new RegExp(findText, caseSensitive ? 'g' : 'gi');
    setLeftText((prev) => prev.replace(regex, ''));
    setRightText((prev) => prev.replace(regex, ''));
  }, [findText, caseSensitive]);

  const handleReplaceAll = useCallback(() => {
    if (!findText) return;
    const regex = new RegExp(findText, caseSensitive ? 'g' : 'gi');
    setLeftText((prev) => prev.replace(regex, ''));
    setRightText((prev) => prev.replace(regex, ''));
  }, [findText, caseSensitive]);

  const computeDifferences = () => {
    return leftText.split('\n').filter((line, index) => line !== rightText.split('\n')[index]).length;
  };

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleWordWrap = useCallback(() => {
    setWordWrap((prev) => !prev);
  }, []);

  const toggleCaseSensitive = useCallback(() => {
    setCaseSensitive((prev) => !prev);
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(prev + 10, 200));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(prev - 10, 50));
  }, []);

  const handleUndo = useCallback((side) => {
    if (side === 'left') {
      if (undoStack.left.length === 0) return;
      const lastText = undoStack.left[undoStack.left.length - 1];
      setRedoStack((prev) => ({ ...prev, left: [...prev.left, leftText] }));
      setLeftText(lastText);
      setUndoStack((prev) => ({ ...prev, left: prev.left.slice(0, -1) }));
    } else {
      if (undoStack.right.length === 0) return;
      const lastText = undoStack.right[undoStack.right.length - 1];
      setRedoStack((prev) => ({ ...prev, right: [...prev.right, rightText] }));
      setRightText(lastText);
      setUndoStack((prev) => ({ ...prev, right: prev.right.slice(0, -1) }));
    }
  }, [undoStack, redoStack, leftText, rightText]);

  const handleRedo = useCallback((side) => {
    if (side === 'left') {
      if (redoStack.left.length === 0) return;
      const lastText = redoStack.left[redoStack.left.length - 1];
      setUndoStack((prev) => ({ ...prev, left: [...prev.left, leftText] }));
      setLeftText(lastText);
      setRedoStack((prev) => ({ ...prev, left: prev.left.slice(0, -1) }));
    } else {
      if (redoStack.right.length === 0) return;
      const lastText = redoStack.right[redoStack.right.length - 1];
      setUndoStack((prev) => ({ ...prev, right: [...prev.right, rightText] }));
      setRightText(lastText);
      setRedoStack((prev) => ({ ...prev, right: prev.right.slice(0, -1) }));
    }
  }, [undoStack, redoStack, leftText, rightText]);

  const handleTextChange = useCallback((side, newText) => {
    if (side === 'left') {
      setUndoStack((prev) => ({ ...prev, left: [...prev.left, leftTextRef.current] }));
      setLeftText(newText);
      leftTextRef.current = newText;
    } else {
      setUndoStack((prev) => ({ ...prev, right: [...prev.right, rightTextRef.current] }));
      setRightText(newText);
      rightTextRef.current = newText;
    }
  }, []);

  const differences = diffLines(leftText, rightText);
  const diffIndices = differences
    .map((part, index) => (part.added || part.removed ? index : -1))
    .filter((index) => index !== -1);

  const handleNextDiff = () => {
    if (currentDiffIndex < diffIndices.length - 1) {
      setCurrentDiffIndex(currentDiffIndex + 1);
      const diffElement = document.getElementById(`diff-${diffIndices[currentDiffIndex + 1]}`);
      diffElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handlePrevDiff = () => {
    if (currentDiffIndex > 0) {
      setCurrentDiffIndex(currentDiffIndex - 1);
      const diffElement = document.getElementById(`diff-${diffIndices[currentDiffIndex - 1]}`);
      diffElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleMergeLeftToRight = () => {
    setRightText(leftText);
  };

  const handleMergeRightToLeft = () => {
    setLeftText(rightText);
  };

  const saveSession = () => {
    const session = { leftText, rightText, theme, wordWrap, caseSensitive };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  };

  const loadSession = () => {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION));
    if (session) {
      setLeftText(session.leftText);
      setRightText(session.rightText);
      setTheme(session.theme);
      setWordWrap(session.wordWrap);
      setCaseSensitive(session.caseSensitive);
    }
  };

  const handleResize = (e) => {
    const newWidth = `${(e.clientX / window.innerWidth) * 100}%`;
    setPaneWidth(newWidth);
  };

  return (
    <div className={`h-screen flex flex-col ${theme === 'dark' ? 'bg-[#1e1e1e] text-[#d4d4d4]' : 'bg-[#ffffff] text-[#000000]'}`}>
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
          <ActionButton onClick={handleReplaceAll}>
            <Replace size={16} />
            <span>Replace All</span>
          </ActionButton>
          <ActionButton onClick={toggleCaseSensitive} active={caseSensitive}>
            <span>Aa</span>
          </ActionButton>
        </div>

        <div className="flex items-center gap-2">
          <ActionButton onClick={toggleWordWrap} active={wordWrap}>
            <WrapText size={16} />
          </ActionButton>
          <ActionButton onClick={handleZoomIn}>
            <ZoomIn size={16} />
          </ActionButton>
          <ActionButton onClick={handleZoomOut}>
            <ZoomOut size={16} />
          </ActionButton>
          <ActionButton onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </ActionButton>
          <ActionButton onClick={saveSession}>
            <Download size={16} />
            <span>Save Session</span>
          </ActionButton>
          <ActionButton onClick={loadSession}>
            <Download size={16} />
            <span>Load Session</span>
          </ActionButton>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1" style={{ width: paneWidth }}>
          <EditorPane
            side="left"
            text={leftText}
            setText={(newText) => handleTextChange('left', newText)}
            copyToClipboard={copyToClipboard}
            copied={copied.left}
            clearText={clearText}
            diffMode={diffMode}
            highlightDifferences={highlightDifferences}
            otherText={rightText}
            wordWrap={wordWrap}
            zoomLevel={zoomLevel}
            handleUndo={() => handleUndo('left')}
            handleRedo={() => handleRedo('left')}
            theme={theme}
          />
        </div>
        <div className="w-2 cursor-col-resize" onMouseDown={handleResize} />
        <div className="flex-1" style={{ width: `calc(100% - ${paneWidth})` }}>
          <EditorPane
            side="right"
            text={rightText}
            setText={(newText) => handleTextChange('right', newText)}
            copyToClipboard={copyToClipboard}
            copied={copied.right}
            clearText={clearText}
            swapTexts={swapTexts}
            diffMode={diffMode}
            highlightDifferences={highlightDifferences}
            otherText={leftText}
            wordWrap={wordWrap}
            zoomLevel={zoomLevel}
            handleUndo={() => handleUndo('right')}
            handleRedo={() => handleRedo('right')}
            theme={theme}
          />
        </div>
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
  wordWrap,
  zoomLevel,
  handleUndo,
  handleRedo,
  theme,
}) => {
  const lines = text.split('\n');
  const otherLines = otherText.split('\n');

  return (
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
          <ActionButton onClick={handleUndo}>
            <Undo size={16} />
          </ActionButton>
          <ActionButton onClick={handleRedo}>
            <Redo size={16} />
          </ActionButton>
        </div>
        <span className="text-sm text-[#858585] font-medium">
          {side === 'left' ? 'ORIGINAL' : 'MODIFIED'}
        </span>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Line Numbers */}
        <div className="w-10 p-4 text-right border-r border-[#3c3c3c] text-sm text-[#858585]">
          {lines.map((_, index) => (
            <div key={index} className="h-5">
              {index + 1}
            </div>
          ))}
        </div>

        {/* Text Editor */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={`flex-1 p-4 ${theme === 'dark' ? 'bg-[#1e1e1e] text-[#d4d4d4]' : 'bg-[#ffffff] text-[#000000]'} resize-none outline-none font-mono text-sm ${
            diffMode ? 'hidden' : 'block'
          }`}
          style={{ whiteSpace: wordWrap ? 'pre-wrap' : 'pre', fontSize: `${zoomLevel}%` }}
          placeholder="Enter or paste text here..."
        />

        {/* Diff View */}
        <div className={`flex-1 p-4 overflow-auto font-mono text-sm ${diffMode ? 'block' : 'hidden'} ${theme === 'dark' ? 'bg-[#1e1e1e] text-[#d4d4d4]' : 'bg-[#ffffff] text-[#000000]'}`}>
          {highlightDifferences(text, otherText)}
        </div>
      </div>
    </div>
  );
};