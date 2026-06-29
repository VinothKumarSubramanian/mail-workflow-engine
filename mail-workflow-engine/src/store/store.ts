import { configureStore } from "@reduxjs/toolkit";
import workflowUiReducer from "./workflowUiSlice";

export const store = configureStore({
  reducer: {
    workflowUi: workflowUiReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
