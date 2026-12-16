// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import App from './App'
import Benvenuto from './componenti/Benvenuto'
import AreaRecensioni from './componenti/AreaRecensioni'
import fantasy from './dati/fantasy.json'

// token e indirizzo finti: i test non devono toccare l'API vera
vi.mock('./configurazione', () => ({
  API_TOKEN: 'token-di-prova',
  COMMENTS_URL: 'https://api.test/comments/',
}))

const recensioniFinte = [
  { _id: '1', comment: 'Bellissimo', rate: 5 },
  { _id: '2', comment: 'Da leggere', rate: 4 },
]

// al posto della fetch vera rispondo sempre con le due recensioni finte
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(recensioniFinte) })),
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

// quanti libri del JSON hanno quel testo nel titolo
const quantiLibri = (testo) =>
  fantasy.filter((libro) => libro.title.toLowerCase().includes(testo)).length

// 1
test('il componente Benvenuto viene montato', () => {
  render(<Benvenuto />)
  expect(screen.getByText('Benvenuto su EpiBooks')).toBeInTheDocument()
})

// 2
test('ci sono tante card quanti sono i libri del JSON', () => {
  const { container } = render(<App />)
  expect(container.querySelectorAll('.card')).toHaveLength(fantasy.length)
})

// 3
test('AreaRecensioni senza libro mostra il messaggio', () => {
  render(<AreaRecensioni bookId={null} />)
  expect(screen.getByText('Seleziona un libro per leggere le recensioni.')).toBeInTheDocument()
})

test('AreaRecensioni con un libro mostra il form', () => {
  render(<AreaRecensioni bookId={fantasy[0].asin} />)
  expect(screen.getByRole('button', { name: 'Invia' })).toBeInTheDocument()
})

// 4
test('scrivendo nella barra restano solo i libri cercati', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Cerca un libro'), 'witcher')

  expect(quantiLibri('witcher')).toBeGreaterThan(0)
  expect(screen.getAllByTestId('libro')).toHaveLength(quantiLibri('witcher'))
})

test('la ricerca non distingue maiuscole e minuscole', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Cerca un libro'), 'WITCHER')

  expect(screen.getAllByTestId('libro')).toHaveLength(quantiLibri('witcher'))
})

test('una ricerca senza risultati non mostra libri, cancellandola tornano tutti', async () => {
  const user = userEvent.setup()
  render(<App />)
  const barra = screen.getByLabelText('Cerca un libro')

  await user.type(barra, 'zzzz')
  expect(screen.queryAllByTestId('libro')).toHaveLength(0)

  await user.clear(barra)
  expect(screen.getAllByTestId('libro')).toHaveLength(fantasy.length)
})

// 5
test('cliccando un libro il bordo cambia colore', async () => {
  const user = userEvent.setup()
  render(<App />)
  const primo = screen.getAllByTestId('libro')[0]

  expect(primo).not.toHaveClass('libro-selezionato')
  await user.click(primo)
  // la classe libro-selezionato è quella che colora il bordo di rosso
  expect(primo).toHaveClass('libro-selezionato')
})

// 6
test('cliccando un secondo libro il primo torna normale', async () => {
  const user = userEvent.setup()
  render(<App />)
  const [primo, secondo] = screen.getAllByTestId('libro')

  await user.click(primo)
  await user.click(secondo)

  expect(primo).not.toHaveClass('libro-selezionato')
  expect(secondo).toHaveClass('libro-selezionato')
})

// 7
test('all\'avvio non ci sono recensioni', () => {
  render(<App />)
  expect(screen.queryAllByTestId('recensione')).toHaveLength(0)
  expect(fetch).not.toHaveBeenCalled()
})

// 8
test('cliccando un libro vengono caricate le sue recensioni', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getAllByTestId('libro')[0])

  // findBy aspetta che la fetch abbia risposto
  expect(await screen.findByText('Bellissimo')).toBeInTheDocument()
  expect(screen.getAllByTestId('recensione')).toHaveLength(2)
  expect(fetch).toHaveBeenCalledWith(
    `https://api.test/comments/${fantasy[0].asin}`,
    expect.anything(),
  )
})
