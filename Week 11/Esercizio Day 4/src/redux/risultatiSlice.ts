import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { URL_LIBRERIA } from '../configurazione'
import type { Libro, RispostaRicerca } from '../tipi/libro'

interface StatoRisultati {
  items: Libro[]
  isLoading: boolean
  errore: string | null
}

const statoIniziale: StatoRisultati = { items: [], isLoading: false, errore: null }

// (testo: string) è il tipo di quello che passo al dispatch
export const cercaLibri = createAsyncThunk('risultati/cerca', async (testo: string) => {
  const campi = 'key,title,author_name,first_publish_year,cover_i'
  const response = await fetch(`${URL_LIBRERIA}/search.json?q=${encodeURIComponent(testo)}&limit=20&fields=${campi}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const risultato: RispostaRicerca = await response.json()
  return risultato.docs
})

const risultatiSlice = createSlice({
  name: 'risultati',
  initialState: statoIniziale,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cercaLibri.pending, (state) => {
        state.isLoading = true
        state.errore = null
      })
      .addCase(cercaLibri.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(cercaLibri.rejected, (state, action) => {
        state.isLoading = false
        state.errore = action.error.message ?? 'errore sconosciuto'
      })
  },
})

export default risultatiSlice.reducer
