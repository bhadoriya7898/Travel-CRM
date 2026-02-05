import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const savedAuth = localStorage.getItem("auth")
  ? JSON.parse(localStorage.getItem("auth"))
  : null;

// Async thunk for login
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/users/login`,
        formData
      );

      console.log(res.data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: savedAuth?.user,
    token: savedAuth?.token,
    branches: savedAuth?.branches,
    rolesByBranch: savedAuth?.rolesByBranch,
    loading: false,
    error: null,
  },
  reducers: {
   logout: (state) => {
  state.user = null;
  state.token = null;
  state.branches = null;
  state.rolesByBranch = null;
  state.error = null;
  localStorage.removeItem("auth");
},

    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.branches = action.payload.branches;
      state.rolesByBranch = action.payload.rolesByBranch;
      localStorage.setItem(
        "auth",
        JSON.stringify({
          user: action.payload.user,
          token: action.payload.token,
          branches: action.payload.branches,
          rolesByBranch: action.payload.rolesByBranch,
        })
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;
        state.token = action.payload.token;
        state.branches = action.payload.branches;
        state.rolesByBranch = action.payload.rolesByBranch;

        // Persist in localStorage
        localStorage.setItem(
          "auth",
          JSON.stringify({
            user: action.payload.user,
            token: action.payload.token,
            branches: action.payload.branches,
            rolesByBranch: action.payload.rolesByBranch,
          })
        );
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;
