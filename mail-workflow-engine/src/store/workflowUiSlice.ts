import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface WorkflowUiState {
  sidebarOpen: boolean;
  approvalStatusFilter: string;
  approvalPriorityFilter: string;
}

const initialState: WorkflowUiState = {
  sidebarOpen: false,
  approvalStatusFilter: "All",
  approvalPriorityFilter: "All"
};

const workflowUiSlice = createSlice({
  name: "workflowUi",
  initialState,
  reducers: {
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = action.payload;
    },
    setApprovalStatusFilter(state, action: PayloadAction<string>) {
      state.approvalStatusFilter = action.payload;
    },
    setApprovalPriorityFilter(state, action: PayloadAction<string>) {
      state.approvalPriorityFilter = action.payload;
    }
  }
});

export const { setApprovalPriorityFilter, setApprovalStatusFilter, setSidebarOpen } = workflowUiSlice.actions;
export default workflowUiSlice.reducer;
