import { createSlice } from '@reduxjs/toolkit'

const preferitiSlice = createSlice({
  name: 'preferiti',
  initialState: { content: [] },
  reducers: {
    aggiungiPreferito: (state, action) => {
      state.content.push(action.payload) // l'offerta intera
    },
    rimuoviPreferito: (state, action) => {
      state.content = state.content.filter((offerta) => offerta._id !== action.payload) // l'id
    },
  },
})

export const { aggiungiPreferito, rimuoviPreferito } = preferitiSlice.actions
export default preferitiSlice.reducer
