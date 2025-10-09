import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  isLoggedIn: boolean
}

export interface UserState {
  user: User | null
  isAuthenticated: boolean
  favorites: string[] // Array of product IDs
  loading: boolean
  error: string | null
}

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
  favorites: [],
  loading: false,
  error: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.user.isLoggedIn = true
      state.isAuthenticated = true
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.favorites = []
    },
    addToFavorites: (state, action: PayloadAction<string>) => {
      const productId = action.payload
      if (!state.favorites.includes(productId)) {
        state.favorites.push(productId)
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      const productId = action.payload
      state.favorites = state.favorites.filter(id => id !== productId)
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const productId = action.payload
      const index = state.favorites.indexOf(productId)
      if (index > -1) {
        state.favorites.splice(index, 1)
      } else {
        state.favorites.push(productId)
      }
    },
  },
})

export const { 
  setUser, 
  setLoading, 
  setError, 
  login, 
  logout, 
  addToFavorites, 
  removeFromFavorites, 
  toggleFavorite 
} = userSlice.actions
export default userSlice.reducer








