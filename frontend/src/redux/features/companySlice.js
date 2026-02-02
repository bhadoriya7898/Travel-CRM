import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeCompany: localStorage.getItem("activeCompany") || null,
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
  },
});

export const { setActiveCompany, clearActiveCompany } =
  companySlice.actions;

export default companySlice.reducer;
