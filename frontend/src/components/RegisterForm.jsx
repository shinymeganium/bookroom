import { useState } from 'react';

function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password2) return setError('Salasanat eivät täsmää');
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: form.username, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onSuccess?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Rekisteröidy</h2>
      {error && <p className="error-msg">{error}</p>}
      <input name="username" placeholder="Käyttäjänimi" value={form.username} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Sähköposti" value={form.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Salasana (min 8 merkkiä)" value={form.password} onChange={handleChange} required />
      <input name="password2" type="password" placeholder="Salasana uudelleen" value={form.password2} onChange={handleChange} required />
      <button type="submit" disabled={loading}>
        {loading ? 'Rekisteröidään...' : 'Rekisteröidy'}
      </button>
    </form>
  );
}

export default RegisterForm;