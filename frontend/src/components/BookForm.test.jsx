import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookForm from './BookForm';

// Apufunktio: renderöi komponentti + UserEvent-instanssi
function setup() {
  const onAdd = vi.fn();    // vi.fn() = valehtelu-funktio (mock)
  const user  = userEvent.setup();
  render(<BookForm onAdd={onAdd} />);
  return { onAdd, user };
}

describe('BookForm', () => {

  it('renderöi kolme kenttää ja lähetysnapin', () => {
    setup();
    // getByPlaceholderText etsii elementin placeholder-tekstin perusteella
    expect(screen.getByPlaceholderText('Kirjan nimi *')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Kirjailija *')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Vuosi')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /lisää kirja/i })).toBeInTheDocument();
  });

  it('kutsuu onAdd oikeilla tiedoilla kun lomake lähetetään', async () => {
    const { onAdd, user } = setup();

    // Kirjoitetaan kenttiin
    await user.type(screen.getByPlaceholderText('Kirjan nimi *'), 'Tuntematon sotilas');
    await user.type(screen.getByPlaceholderText('Kirjailija *'), 'Väinö Linna');
    await user.type(screen.getByPlaceholderText('Vuosi'), '1954');

    // Lähetetään lomake
    await user.click(screen.getByRole('button', { name: /lisää kirja/i }));

    // Tarkistetaan, että mock-funktiota kutsuttiin oikeilla arvoilla
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith({
      title: 'Tuntematon sotilas',
      author: 'Väinö Linna',
      year: 1954,
    });
  });

  it('ei lähetä lomaketta jos otsikko puuttuu', async () => {
    const { onAdd, user } = setup();

    // Täytetään vain kirjailija, ei otsikkoa
    await user.type(screen.getByPlaceholderText('Kirjailija *'), 'Väinö Linna');
    await user.click(screen.getByRole('button', { name: /lisää kirja/i }));

    expect(onAdd).not.toHaveBeenCalled();
  });

  it('tyhjentää lomakkeen lähetyksen jälkeen', async () => {
    const { user } = setup();

    const titleInput = screen.getByPlaceholderText('Kirjan nimi *');
    await user.type(titleInput, 'Testi');
    await user.type(screen.getByPlaceholderText('Kirjailija *'), 'Kirjailija');
    await user.click(screen.getByRole('button', { name: /lisää kirja/i }));

    expect(titleInput).toHaveValue('');   // kenttä on tyhjentynyt
  });
});