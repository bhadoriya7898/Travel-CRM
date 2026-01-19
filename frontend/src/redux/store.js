import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/authSlice.js"
import loaderReducer from "./features/loaderSlice.js"

const store = configureStore({
  reducer: {
    auth: authReducer,
    loader:loaderReducer
  },
})

export default store
