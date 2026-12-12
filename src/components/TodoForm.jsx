import { useState, useRef } from 'react';
import { useTodos } from '../TodoContext';
import { validateTodoTitle, MAX_TODO_LENGTH } from '../utils/todoValidation';

function TodoForm() {
  const { addTodo } = useTodos();
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRef = useRef(null);
  const counterRef = useRef(null);

  const error = validateTodoTitle(text);
  const isTooLong = text.length > MAX_TODO_LENGTH;
  const isNearLimit = text.length >= MAX_TODO_LENGTH - 15 && !isTooLong;
  const showError = Boolean(error) && (isTooLong || touched || hasSubmitted);

  const handleChange = (e) => {
    const val = e.target.value;
    setText(val);
    
    if (counterRef.current) {
      counterRef.current.textContent = `${val.length} / ${MAX_TODO_LENGTH}`;
      
      if (val.length > MAX_TODO_LENGTH) {
        counterRef.current.style.color = 'red';
        counterRef.current.style.fontWeight = 'bold';
      } else if (val.length >= MAX_TODO_LENGTH - 15) {
        counterRef.current.style.color = 'orange';
        counterRef.current.style.fontWeight = 'bold';
      } else {
        counterRef.current.style.color = '#888';
        counterRef.current.style.fontWeight = 'normal';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setText('');
      setTouched(false);
      setHasSubmitted(false);
      
      if (counterRef.current) {
        counterRef.current.textContent = `0 / ${MAX_TODO_LENGTH}`;
        counterRef.current.style.color = '#888';
        counterRef.current.style.fontWeight = 'normal';
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (error) { 
      setHasSubmitted(true); 
      inputRef.current?.focus();
      return; 
    }
    addTodo(text.trim());
    setText('');
    setTouched(false);
    setHasSubmitted(false);
    
    if (counterRef.current) {
      counterRef.current.textContent = `0 / ${MAX_TODO_LENGTH}`;
      counterRef.current.style.color = '#888';
      counterRef.current.style.fontWeight = 'normal';
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate style={{ marginBottom: '15px' }}>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          ref={inputRef}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={() => setTouched(true)}
          placeholder="Что нужно сделать?" // <-- Убрали подсказку про Esc
          style={{ 
            flex: 1, padding: '8px', 
            border: showError ? '2px solid red' : '1px solid #ccc',
            backgroundColor: showError ? '#ffe6e6' : '#ffffff',
            color: '#000000', borderRadius: '4px', fontSize: '16px'
          }}
        />
        <button type="submit" disabled={isTooLong} style={{ padding: '8px 15px', fontSize: '16px' }}>
          Добавить
        </button>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', fontSize: '12px' }}>
        {showError ? (
          <span style={{ color: 'red' }}>{error}</span>
        ) : <span />}
        
        <span ref={counterRef} style={{ color: '#888' }}>
          0 / {MAX_TODO_LENGTH}
        </span>
      </div>
    </form>
  );
}

export default TodoForm;