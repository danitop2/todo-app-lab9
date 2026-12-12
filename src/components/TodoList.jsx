import TodoItem from './TodoItem';

const EMPTY_MESSAGES = {
  all: 'Задач пока нет',
  active: 'Нет активных задач',
  completed: 'Нет выполненных задач',
};

function TodoList({ todos, isSearchActive, searchError, totalCount, filter, searchQuery }) {
  if (searchError) {
    return <p style={{ color: 'red', textAlign: 'center' }}>{searchError}</p>;
  }

  if (todos.length === 0) {
    if (isSearchActive) {
      return <p style={{ textAlign: 'center', color: '#888' }}>По вашему запросу задачи не найдены</p>;
    }
    const message = totalCount === 0 ? EMPTY_MESSAGES.all : (EMPTY_MESSAGES[filter] || EMPTY_MESSAGES.all);
    return <p style={{ textAlign: 'center', color: '#888' }}>{message}</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem 
          key={`${todo.id}-${searchQuery || 'all'}`} // <-- ЗАЩИТА ОТ ВЫЛЕТОВ
          todo={todo} 
          searchQuery={searchQuery} 
        />
      ))}
    </ul>
  );
}

export default TodoList;