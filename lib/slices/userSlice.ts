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
  loading: boolean
  error: string | null
}

const initialState: UserState = {
  user: null,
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
    },
    logout: (state) => {
      state.user = null
    },
  },
})

export const { setUser, setLoading, setError, login, logout } = userSlice.actions
export default userSlice.reducer






