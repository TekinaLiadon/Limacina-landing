import { configureStore } from "@reduxjs/toolkit";
import { themeSlice } from "@/features/theme-switcher";

export const store = configureStore({
  reducer: {
    [themeSlice.name]: themeSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
