import { useState, useEffect } from "react";
import BookForm from "./components/BookForm";
import { Search } from "./components/Search";
import BookList from "./components/BookList";
import { useAuth } from "./context/AuthContext";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm"
import "./App.css";

function App() {
  const { token, user, logout } = useAuth();
  const [books, setBooks] = useState([]);
  const [mode, setMode] = useState(true);
  const [query, setQuery] = useState("");
  const [view, setView] = useState('login');
  const [error, setError] = useState(null);

   // Lisätään Authorization-header kaikkiin kirjoituspyyntöihin
  const authFetch = (url, options = {}) =>
    fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

   const fetchBooks = async () => {
    try {
      const res = await fetch('/api/books');
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setError('Kirjojen haku epäonnistui');
    }
  };

  // Haetaan kirjat aina kun kirjautumistila muuttuu
  useEffect(() => {
    if (token) fetchBooks();
  }, [token]);

  const addBook = async (bookData) => {
    const res = await authFetch('/api/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    });
    if (res.ok) {
      const newBook = await res.json();
      setBooks([newBook, ...books]);
    } else {
      const data = await res.json();
      setError(data.error);
    }
  };

  const deleteBook = async (id) => {
    const res = await authFetch(`/api/books/${id}`, { method: 'DELETE' });
    if (res.ok) setBooks(books.filter((b) => b._id !== id));
  };

  const toggleRead = async (id, currentRead) => {
    const res = await authFetch(`/api/books/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ read: !currentRead }),
    });
    if (res.ok) {
      const updated = await res.json();
      setBooks(books.map((b) => (b._id === id ? updated : b)));
    }
  };

  // Ei kirjautunutta: näytetään kirjautumis- tai rekisteröitymislomake
  if (!token) {
    return (
      <div className="app">
        <h1>📚 Kirjahuone</h1>
        {view === 'login' ? (
          <>
            <LoginForm onSuccess={fetchBooks} />
            <p className="switch-view">
              Ei tunnuksia?{' '}
              <button className="link-btn" onClick={() => setView('register')}>
                Rekisteröidy
              </button>
            </p>
          </>
        ) : (
          <>
            <RegisterForm onSuccess={() => setView('login')} />
            <p className="switch-view">
              Jo tunnukset?{' '}
              <button className="link-btn" onClick={() => setView('login')}>
                Kirjaudu sisään
              </button>
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>📚 Kirjahuone</h1>
        <div>
          Kirjautunut: <strong>{user?.username}</strong>
          <button onClick={logout} className="btn-logout">Kirjaudu ulos</button>
        </div>
      </div>

      <BookForm onAdd={addBook} />

      <Search mode={mode} setMode={setMode} setQuery={setQuery} />

      <BookList
        books={books}
        mode={mode}
        query={query}
        onDelete={deleteBook}
        onToggleRead={toggleRead}
        currentUserId={user?.id}
      />
    </div>
  );
}

export default App;
