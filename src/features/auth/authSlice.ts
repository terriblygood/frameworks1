import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type Role = 'manager' | 'engineer' | 'observer'

type User = {
  id: string
  email: string
  name: string
  role: Role
}

type AuthState = {
  user: User | null
  token: string | null
}

const initialState: AuthState = {
  user: null,
  token: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user
      state.token = action.payload.token
    },
    signOut(state) {
      state.user = null
      state.token = null
    },
  },
})

export const { signIn, signOut } = authSlice.actions
export default authSlice.reducer


