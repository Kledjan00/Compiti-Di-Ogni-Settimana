import { configureStore } from '@reduxjs/toolkit'
import risultatiReducer from './risultatiSlice'

export const store = configureStore({
  reducer: {
    risultati: risultatiReducer,
  },
})

// i tipi si ricavano dallo store, non si scrivono a mano
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
