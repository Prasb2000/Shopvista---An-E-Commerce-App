import { createSlice } from '@reduxjs/toolkit';

// Mock user database (stored in memory)
const mockUsers = [
  { id: 1, name: 'Prasanna', email: 'prasanna@demo.com', password: 'demo123', joined: 'Jan 2025' }
];

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    error: null,
    users: mockUsers,
  },
  reducers: {
    login(state, action) {
      const { email, password } = action.payload;
      const found = state.users.find(u => u.email === email && u.password === password);
      if (found) {
        const { password: _, ...safeUser } = found;
        state.user = safeUser;
        state.isAuthenticated = true;
        state.error = null;
      } else {
        state.error = 'Invalid email or password.';
      }
    },
    signup(state, action) {
      const { name, email, password } = action.payload;
      const exists = state.users.find(u => u.email === email);
      if (exists) {
        state.error = 'An account with this email already exists.';
      } else {
        const newUser = {
          id: state.users.length + 1,
          name,
          email,
          password,
          joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        };
        state.users.push(newUser);
        const { password: _, ...safeUser } = newUser;
        state.user = safeUser;
        state.isAuthenticated = true;
        state.error = null;
      }
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    }
  }
});

export const { login, signup, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
