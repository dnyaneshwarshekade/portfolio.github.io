import React, { useState } from 'react';
import DiffViewer from './DiffViewer';

const TextCompare = () => {
  const [oldText, setOldText] = useState('');
  const [newText, setNewText] = useState('');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Text Comparison Tool</h1>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ flex: 1 }}>
          <h2>Old Text</h2>
          <textarea
            value={oldText}
            onChange={(e) => setOldText(e.target.value)}
            style={{ width: '100%', height: '200px', padding: '10px', fontSize: '16px' }}
            placeholder="Enter old text here..."
          />
        </div>
        <div style={{ flex: 1 }}>
          <h2>New Text</h2>
          <textarea
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            style={{ width: '100%', height: '200px', padding: '10px', fontSize: '16px' }}
            placeholder="Enter new text here..."
          />
        </div>
      </div>
      <div>
        <h2>Comparison Result</h2>
        <DiffViewer
          oldValue={oldText}
          newValue={newText}
          splitView={true}
          useDarkTheme={false}
        />
      </div>
    </div>
  );
};

export default TextCompare;