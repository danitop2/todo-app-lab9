import { useRef, useState, useEffect } from 'react';

function TodoSearch({ value, onChange, isSearching }) {
  const inputRef = useRef(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('search_history');
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch (e) { }
    }
  }, []);

  useEffect(() => {
    if (!value || value.trim().length < 2) return;
    
    const timer = setTimeout(() => {
      const trimmed = value.trim();
      setHistory((prev) => {
        const newHistory = [trimmed, ...prev.filter(item => item !== trimmed)].slice(0, 5);
        localStorage.setItem('search_history', JSON.stringify(newHistory));
        return newHistory;
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [value]);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') handleClear();
  };

  const handleHistoryClick = (query) => {
    onChange(query);
    inputRef.current?.focus();
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('search_history');
  };

  return (
    <div style={{ margin: '15px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Поиск задач..."
          style={{ 
            flex: 1, padding: '8px', backgroundColor: '#ffffff', color: '#000000',
            border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px'
          }}
        />
        {value && (
          <button onClick={handleClear} type="button" style={{ padding: '8px 12px', cursor: 'pointer' }}>
            Очистить
          </button>
        )}
        {isSearching && <span style={{ fontSize: '12px', color: '#888' }}>Поиск...</span>}
      </div>

      {history.length > 0 && (
        <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#888' }}>История:</span>
          {history.map((item, index) => (
            <button
              key={index}
              onClick={() => handleHistoryClick(item)}
              style={{ padding: '4px 10px', fontSize: '12px', cursor: 'pointer', backgroundColor: '#444', color: '#fff', border: 'none', borderRadius: '12px' }}
            >
              {item}
            </button>
          ))}
          <button onClick={clearHistory} style={{ background: 'transparent', border: 'none', color: '#dc3545', fontSize: '12px', cursor: 'pointer' }}>
            Очистить историю
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoSearch;