import { useState } from 'react';
import { useTodos } from '../TodoContext';
import { validateTodoTitle } from '../utils/todoValidation';

function TodoItem({ todo, searchQuery }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editError, setEditError] = useState('');

  const handleSave = () => {
    const error = validateTodoTitle(editText);
    if (error) {
      setEditError(error);
      return;
    }
    editTodo(todo.id, editText.trim());
    setIsEditing(false);
    setEditError('');
  };

  // Безопасная функция подсветки
  const renderHighlightedText = () => {
    if (!searchQuery || !todo.text) return todo.text;
    
    const lowerText = todo.text.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();
    const index = lowerText.indexOf(lowerQuery);
    
    if (index === -1) return todo.text;

    const before = todo.text.slice(0, index);
    const match = todo.text.slice(index, index + lowerQuery.length);
    const after = todo.text.slice(index + lowerQuery.length);

    return [
      before,
      <mark key="highlight" style={{ backgroundColor: '#ffeb3b', color: '#000', borderRadius: '2px', padding: '0 2px' }}>
        {match}
      </mark>,
      after
    ];
  };

  return (
    <li style={{ display: 'flex', flexDirection: 'column', padding: '10px', borderBottom: '1px solid #333',
      textDecoration: !isEditing && todo.completed ? 'line-through' : 'none',
      color: !isEditing && todo.completed ? '#888' : 'inherit'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
          <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
          
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => { setEditText(e.target.value); setEditError(''); }}
              onBlur={handleSave}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
              style={{ flex: 1, padding: '2px', border: editError ? '1px solid red' : '1px solid #ccc', backgroundColor: '#ffffff', color: '#000000', borderRadius: '4px' }}
            />
          ) : (
            <span onDoubleClick={() => setIsEditing(true)} style={{ cursor: 'pointer', flex: 1 }}>
              {renderHighlightedText()}
            </span>
          )}
        </div>
        <button onClick={() => deleteTodo(todo.id)} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginLeft: '10px' }}>
          Удалить
        </button>
      </div>
      {isEditing && editError && (
        <span style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{editError}</span>
      )}
    </li>
  );
}

export default TodoItem;