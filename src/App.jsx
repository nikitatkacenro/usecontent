import React, { useReducer } from 'react';

function themeReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return action.payload;
    default:
      return state;
  }
}

function ThemeToggle() {
  const [theme, dispatch] = useReducer(themeReducer, 'light');

  return (
    <div style={{
      padding: '20px',
      background: theme === 'dark' ? '#333' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000',
      minHeight: '200px'
    }}>
      <button onClick={() => dispatch({
        type: 'SET_THEME',
        payload: 'light'
      })}>
        ☀️ Светлая
      </button>

      <button onClick={() => dispatch({
        type: 'SET_THEME',
        payload: 'dark'
      })}>
        🌙 Тёмная
      </button>

      <p>Текущая тема: {theme}</p>
    </div>
  );
}

export default ThemeToggle;
