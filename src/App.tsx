import { useState, useCallback } from 'react'
import type { Todo } from './types'
import './App.css'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputText, setInputText] = useState('')

  const addTodo = useCallback(() => {
    const trimmed = inputText.trim()
    if (!trimmed) return
    setTodos(prev => [
      { id: generateId(), text: trimmed, completed: false, createdAt: new Date() },
      ...prev,
    ])
    setInputText('')
  }, [inputText])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    )
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) addTodo()
  }

  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">タスク管理</h1>
          {todos.length > 0 && (
            <p className="subtitle">
              残り <span className="count">{remaining}</span> / {todos.length} 件
            </p>
          )}
        </header>

        <div className="input-area">
          <input
            type="text"
            className="input"
            placeholder="新しいタスクを入力..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={100}
          />
          <button
            className="add-button"
            onClick={addTodo}
            disabled={!inputText.trim()}
            aria-label="タスクを追加"
          >
            追加
          </button>
        </div>

        {todos.length === 0 ? (
          <div className="empty">
            <p className="empty-icon">✓</p>
            <p className="empty-text">タスクはありません</p>
            <p className="empty-hint">上のフォームからタスクを追加しましょう</p>
          </div>
        ) : (
          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <button
                  className="checkbox"
                  onClick={() => toggleTodo(todo.id)}
                  aria-label={todo.completed ? '未完了に戻す' : '完了にする'}
                >
                  {todo.completed && (
                    <svg viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
                <span className="todo-text">{todo.text}</span>
                <button
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="削除"
                >
                  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.some(t => t.completed) && (
          <button
            className="clear-button"
            onClick={() => setTodos(prev => prev.filter(t => !t.completed))}
          >
            完了済みを削除
          </button>
        )}
      </div>
    </div>
  )
}

export default App
