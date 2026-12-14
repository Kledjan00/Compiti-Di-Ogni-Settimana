import { configureStore } from '@reduxjs/toolkit'
import preferitiReducer from './preferitiSlice'

export const store = configureStore({
  reducer: {
    // nei componenti la lista si legge con state.preferiti.content
    preferiti: preferitiReducer,
  },
})
