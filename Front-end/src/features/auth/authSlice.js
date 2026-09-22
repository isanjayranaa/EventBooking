import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  getProfile,
  loginUser,
  logoutUser,
  registerUser,
  verifyOtp,
} from "./authService";


// REGISTER
export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await registerUser(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


// VERIFY OTP
export const verifyUserOtp = createAsyncThunk(
  "auth/verify-otp",
  async (otpData, { rejectWithValue }) => {
    try {
      const response = await verifyOtp(otpData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


// LOGIN
export const login = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await loginUser(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


// GET CURRENT USER
export const getCurrentUser = createAsyncThunk(
  "auth/profile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getProfile();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


// LOGOUT
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await logoutUser();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  authLoading: true,
  error: null,
};


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // ================= REGISTER =================

      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(register.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      })


      // ================= VERIFY OTP =================

      .addCase(verifyUserOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(verifyUserOtp.fulfilled, (state, action) => {
        state.loading = false;

        // User becomes authenticated after verification
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })

      .addCase(verifyUserOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "OTP verification failed";
      })


      // ================= LOGIN =================

      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })


      // ================= GET CURRENT USER =================

      .addCase(getCurrentUser.pending, (state) => {
        state.authLoading = true;
      })

      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.authLoading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })

      .addCase(getCurrentUser.rejected, (state) => {
        state.authLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })


      // ================= LOGOUT =================

      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      })

      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Logout failed";
      });
  },
});


export default authSlice.reducer;