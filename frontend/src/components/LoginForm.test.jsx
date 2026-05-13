import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';
import { AuthProvider } from '../context/AuthContext';

// Kääritään AuthProvider:iin, koska LoginForm käyttää useAuth()-hookia
function renderWithAuth(ui) {
  return render(<AuthProvider>{ui}</AuthProvider>);
}

describe('LoginForm', () => {

  beforeEach(() => {
    // Mockitaan globaali fetch-funktio
    vi.stubGlobal('fetch', vi.fn());
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('näyttää virheviestin väärillä tunnuksilla', async () => {
    // Mock palauttaa 401-vastauksen
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Virheellinen sähköposti tai salasana' }),
    });

    const user = userEvent.setup();
    renderWithAuth(<LoginForm />);

    await user.type(screen.getByPlaceholderText('Sähköposti'), 'matti@test.com');
    await user.type(screen.getByPlaceholderText('Salasana'), 'vaarasalasana');
    await user.click(screen.getByRole('button', { name: /kirjaudu/i }));

    // Odotetaan asynkronista virheviestiä
    await waitFor(() => {
      expect(screen.getByText(/Virheellinen/)).toBeInTheDocument();
    });
  });

  it('kutsuu onSuccess onnistuneen kirjautumisen jälkeen', async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        token: 'fake-jwt-token',
        user: { id: '123', username: 'matti', email: 'matti@test.com' },
      }),
    });

    const onSuccess = vi.fn();
    const user = userEvent.setup();
    renderWithAuth(<LoginForm onSuccess={onSuccess} />);

    await user.type(screen.getByPlaceholderText('Sähköposti'), 'matti@test.com');
    await user.type(screen.getByPlaceholderText('Salasana'), 'salasana123');
    await user.click(screen.getByRole('button', { name: /kirjaudu/i }));

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledTimes(1);
      expect(localStorage.getItem('token')).toBe('fake-jwt-token');
    });
  });
});