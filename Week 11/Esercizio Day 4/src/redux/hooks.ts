import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './store'

// useDispatch e useSelector già tipizzati, da usare nei componenti
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
