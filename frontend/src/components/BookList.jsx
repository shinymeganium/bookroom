function BookList({ books, mode, query, onDelete, onToggleRead }) {

  if (books.length === 0) {
    return <p className="empty">Ei kirjoja vielä – lisää ensimmäinen!</p>;
  }

  let term = mode ? "title" : "author";

  return (
    <ul className="book-list">
      {books.filter(b => b[term].includes(query)).map((book) => (
        <li key={book._id} className={`book-item ${book.read ? 'read' : ''}`}>
          <div className="book-info">
            <strong>{book.title}</strong>
            <span className="author">{book.author}</span>
            {book.year && <span className="year">({book.year})</span>}
          </div>
          <div className="book-actions">
            <button
              onClick={() => onToggleRead(book._id, book.read)}
              title={book.read ? 'Merkitse lukemattomaksi' : 'Merkitse luetuksi'}
              className="btn-read"
            >
              {book.read ? '↩ Lukematon' : '✓ Luettu'}
            </button>
            <button
              onClick={() => onDelete(book._id)}
              className="btn-delete"
            >
              Poista
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default BookList;