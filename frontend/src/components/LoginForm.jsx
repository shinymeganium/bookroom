import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function LoginForm({ onSuccess }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      login(data.token, data.user);
      onSuccess?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Kirjaudu sisään</h2>
      {error && <p className="error-msg">{error}</p>}
      <input name="email"    type="email"    placeholder="Sähköposti" value={form.email}    onChange={handleChange} required />
      <input name="password" type="password" placeholder="Salasana"   value={form.password} onChange={handleChange} required />
      <button type="submit" disabled={loading}>
        {loading ? 'Kirjaudutaan...' : 'Kirjaudu'}
      </button>
    </form>
  );
}

export default LoginForm;