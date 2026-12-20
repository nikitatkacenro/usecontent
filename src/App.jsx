import React, { createContext, useContext, useReducer } from "react";

const ThemeContext = createContext();

function themeReducer(state, action) {
  switch (action.type) {
    case "SET_THEME":
      return action.payload;
    default:
      return state;
  }
}

function App() {
  const [theme, dispatch] = useReducer(themeReducer, "light");

  return (
    <ThemeContext.Provider value={{ theme, dispatch }}>
      <div style={{ padding: "20px" }}>
        <Header />
        <MainContent />
        <ThemeToggle />
      </div>
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme } = useContext(ThemeContext);

  return (
    <header>
      <h1>Заголовок</h1>
      <p>Текущая тема: {theme}</p>
    </header>
  );
}

function MainContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: "20px",
        background: theme === "dark" ? "#333" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        minHeight: "200px",
      }}
    >
      <p>Основной контент приложения</p>
      <button>Обычная кнопка</button>
    </div>
  );
}

function ThemeToggle() {
  const { dispatch } = useContext(ThemeContext);

  return (
    <div>
      <button
        onClick={() =>
          dispatch({
            type: "SET_THEME",
            payload: "light",
          })
        }
      >
        ☀️ Светлая
      </button>

      <button
        onClick={() =>
          dispatch({
            type: "SET_THEME",
            payload: "dark",
          })
        }
      >
        🌙 Тёмная
      </button>
    </div>
  );
}

export default App;
