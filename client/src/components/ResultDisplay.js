import React from 'react';

export default function ResultDisplay({ result }) {
  if (!result) return null;
  return (
    <div className="result pretty-json">
      <pre>{typeof result === 'string' ? result : JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
