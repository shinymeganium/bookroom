import { useState, useEffect } from "react";
import BookForm from "./components/BookForm";
import { Search } from "./components/Search";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [mode, setMode] = useState(true);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Haetaan kirjat backendistä
  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/books"); // Vite proxy ohjaa → localhost:3001
      if (!res.ok) throw new Error("Virhe haussa");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []); // [] = ajetaan vain kerran komponentin latautuessa

  // Lisätään uusi kirja
  const addBook = async (bookData) => {
    const res = await fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    if (res.ok) {
      fetchBooks(); // päivitetään lista lisäyksen jälkeen
    } else {
      const err = await res.json();
      alert("Virhe: " + err.error);
    }
  };

  // Poistetaan kirja
  const deleteBook = async (id) => {
    if (!confirm("Poistetaanko kirja?")) return;
    await fetch(`/api/books/${id}`, { method: "DELETE" });
    fetchBooks();
  };

  // Vaihdetaan luettu-tila
  const toggleRead = async (id, currentRead) => {
    await fetch(`/api/books/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !currentRead }),
    });
    fetchBooks();
  };

  return (
    <div className="app">
      <h1>📚 Kirjahuone</h1>
      <BookForm onAdd={addBook} />
      <Search mode={mode} setMode={setMode} setQuery={setQuery} />
      {loading && <p>Ladataan...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && (
        <BookList
          books={books}
          mode={mode}
          query={query}
          onDelete={deleteBook}
          onToggleRead={toggleRead}
        />
      )}
    </div>
  );
}

export default App;
