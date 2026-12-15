import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { URL_OFFERTE } from '../configurazione'

// action creator asincrono: createAsyncThunk genera da solo le tre azioni
// pending, fulfilled e rejected
// quello che ritorna la funzione diventa il payload di fulfilled
export const cercaOfferte = createAsyncThunk('risultati/cerca', async (testo) => {
  const response = await fetch(`${URL_OFFERTE}?search=${encodeURIComponent(testo)}&limit=20`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const risultato = await response.json()
  return risultato.data
})

const risultatiSlice = createSlice({
  name: 'risultati',
  // i tre stati della fetch: dati, caricamento ed errore
  initialState: { items: [], isLoading: false, errore: null },
  reducers: {},
  // extraReducers risponde alle azioni generate dal thunk
  extraReducers: (builder) => {
    builder
      .addCase(cercaOfferte.pending, (state) => {
        state.isLoading = true
        state.errore = null
      })
      .addCase(cercaOfferte.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(cercaOfferte.rejected, (state, action) => {
        state.isLoading = false
        state.errore = action.error.message
      })
  },
})

export default risultatiSlice.reducer
