// src/store/authSlice.jsx
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// --- Login User ---
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }) => {
    // yahan aap API/Firebase ka call kar sakte ho
    // abhi dummy user return kar raha hoon
    if (email === "admin@test.com" && password === "1234") {
      return { email, role: "admin" };
    } else if (email === "manager@test.com" && password === "1234") {
      return { email, role: "manager" };
    } else {
      return { email, role: "customer" };
    }
  }
);

// --- Signup User ---
export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async ({ email, password, role }) => {
    // yahan bhi API/Firebase ka call aayega
    return { email, role };
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    role: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.role = null;
    },
  },
  extraReducers: (builder) => {
    // --- Login ---
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.role = action.payload.role;
      })
      .addCase(loginUser.rejected, (state) => {
        state.loading = false;
        state.error = "Invalid login credentials";
      });

    // --- Signup ---
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.role = action.payload.role;
      })
      .addCase(signupUser.rejected, (state) => {
        state.loading = false;
        state.error = "Signup failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
