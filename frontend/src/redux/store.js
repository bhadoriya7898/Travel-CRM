import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/authSlice.js"
import loaderReducer from "./features/loaderSlice.js"
import companyReducer from "./features/companySlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    loader:loaderReducer,
    company: companyReducer
  },
})

export default store
