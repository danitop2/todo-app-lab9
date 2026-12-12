import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { TodoProvider } from './TodoContext.jsx' // <-- Импорт
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TodoProvider> {/* <-- Обертка */}
      <App />
    </TodoProvider>
  </React.StrictMode>,
)