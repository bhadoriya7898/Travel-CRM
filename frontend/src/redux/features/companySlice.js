import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeCompany: localStorage.getItem("activeCompany") || null,
  activeBranch: localStorage.getItem("activeBranch") || null,
};

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    setActiveCompany: (state, action) => {
      state.activeCompany = action.payload;
      localStorage.setItem("activeCompany", action.payload);
    },
    clearActiveCompany: (state) => {
      state.activeCompany = null;
      localStorage.removeItem("activeCompany");
    },
    setActiveBranch: (state, action) => {
      state.activeBranch = action.payload;
      localStorage.setItem("activeBranch", action.payload);
    },
    clearActiveBranch: (state) => {
      state.activeBranch = null;
      localStorage.removeItem("activeBranch");
    },
  },
});

export const { setActiveCompany, clearActiveCompany, setActiveBranch, clearActiveBranch } = companySlice.actions;

export default companySlice.reducer;
