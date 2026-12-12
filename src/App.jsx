import { useState, useMemo, useEffect } from 'react';
import { useTodos } from './TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoSearch from './components/TodoSearch';
import { useDebounce } from './hooks/useDebounce';
import { searchTodos } from './api/todosApi';

function App() {
  const { todos, clearCompleted } = useTodos();
  const [filter, setFilter] = useState('all');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null);
      setIsSearching(false);
      setSearchError('');
      return undefined;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setSearchError('');

    searchTodos(debouncedQuery, { signal: controller.signal })
      .then((matched) => {
        setSearchResults(matched);
        setIsSearching(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSearchError(err.message || 'Не удалось выполнить поиск');
        setIsSearching(false);
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  const isSearchActive = Boolean(trimmedQuery) && Boolean(debouncedQuery);
  
  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive || searchResults === null) return todos;
    const todosById = new Map(todos.map((todo) => [todo.id, todo]));
    return searchResults.map((item) => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

  const filteredTodos = visibleBaseTodos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  const getBtnStyle = (type) => ({
    padding: '5px 10px', margin: '0 5px',
    backgroundColor: filter === type ? '#007bff' : '#eee',
    color: filter === type ? 'white' : 'black',
    border: 'none', borderRadius: '4px', cursor: 'pointer'
  });

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Мои задачи</h1>
      
      <TodoForm />
      <TodoSearch value={searchQuery} onChange={setSearchQuery} isSearching={isSearching} />

      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <button style={getBtnStyle('all')} onClick={() => setFilter('all')}>Все</button>
        <button style={getBtnStyle('active')} onClick={() => setFilter('active')}>Активные</button>
        <button style={getBtnStyle('completed')} onClick={() => setFilter('completed')}>Выполненные</button>
      </div>

      <TodoList 
        todos={filteredTodos} 
        isSearchActive={isSearchActive} 
        searchError={searchError} 
        totalCount={todos.length}
        filter={filter}
        searchQuery={debouncedQuery}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <span>Осталось активных: <b>{activeCount}</b></span>
        <button onClick={clearCompleted} style={{ background: 'transparent', border: 'none', color: 'red', cursor: 'pointer', textDecoration: 'underline' }}>
          Очистить выполненные
        </button>
      </div>
    </div>
  );
}

export default App;