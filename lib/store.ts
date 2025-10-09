import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from '@reduxjs/toolkit'
import productsReducer from './slices/productsSlice'
import cartReducer from './slices/cartSlice'
import userReducer from './slices/userSlice'

// Persist configurations for different slices
const cartPersistConfig = {
  key: 'cart',
  storage,
  whitelist: ['items', 'total', 'itemCount'], // Only persist cart items and totals
}

const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['isAuthenticated', 'userInfo', 'favorites'], // Persist user auth and favorites
}

// Persisted reducers
const persistedCartReducer = persistReducer(cartPersistConfig, cartReducer)
const persistedUserReducer = persistReducer(userPersistConfig, userReducer)

// Root reducer
const rootReducer = combineReducers({
  products: productsReducer, // Products don't need persistence (loaded from API)
  cart: persistedCartReducer,
  user: persistedUserReducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/PAUSE', 'persist/PURGE', 'persist/REGISTER'],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


