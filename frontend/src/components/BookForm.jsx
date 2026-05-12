import { useState } from 'react';

function BookForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', author: '', year: '' });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) return;
    onAdd({
      title: form.title,
      author: form.author,
      year: form.year ? Number(form.year) : undefined,
    });
    setForm({ title: '', author: '', year: '' });   // tyhjennä lomake
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="book-form">
      <input
        name="title"
        placeholder="Kirjan nimi *"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        name="author"
        placeholder="Kirjailija *"
        value={form.author}
        onChange={handleChange}
        required
      />
      <input
        name="year"
        type="number"
        placeholder="Vuosi"
        value={form.year}
        onChange={handleChange}
        min="1000"
        max={new Date().getFullYear()}
      />
      <button type="submit">Lisää kirja</button>
    </form>


    </>
  );
}

export default BookForm;