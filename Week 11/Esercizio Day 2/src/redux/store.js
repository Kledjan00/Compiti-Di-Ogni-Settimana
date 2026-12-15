import { configureStore } from '@reduxjs/toolkit'
import preferitiReducer from './preferitiSlice'
import risultatiReducer from './risultatiSlice'

export const store = configureStore({
  reducer: {
    // ogni reducer gestisce la sua fetta dello store
    // i preferiti si leggono con state.preferiti.content
    preferiti: preferitiReducer,
    // i risultati si leggono con state.risultati.items, .isLoading e .errore
    risultati: risultatiReducer,
  },
})
