import { useDispatch, useSelector } from 'react-redux'
import type { TypedUseSelectorHook } from 'react-redux'
import type { RootState, AppDispatch } from './store'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// Custom hook to check if a product is favorited
export const useIsFavorited = (productId: string) => {
  const favorites = useAppSelector((state) => state.user.favorites)
  return favorites.includes(productId)
}

// Custom hook to get cart item count
export const useCartItemCount = () => {
  return useAppSelector((state) => state.cart.itemCount)
}

// Custom hook to get cart total
export const useCartTotal = () => {
  return useAppSelector((state) => state.cart.total)
}

// Custom hook to get cart items
export const useCartItems = () => {
  return useAppSelector((state) => state.cart.items)
}

// Custom hook to check if user is authenticated
export const useIsAuthenticated = () => {
  return useAppSelector((state) => state.user.isAuthenticated)
}