import { configureStore, createSlice } from "@reduxjs/toolkit";
import { STARTING_RESIDENTS } from "../constants";

function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
}


const authSlice = createSlice({
  name: "auth",
  initialState: { currentUser: loadData("rms_user", null) },
  reducers: {
    login(state, action) {
      state.currentUser = action.payload;
      saveData("rms_user", action.payload);
    },
    logout(state) {
      state.currentUser = null;
      localStorage.removeItem("rms_user");
    },
  },
});


const residentsSlice = createSlice({
  name: "residents",
  initialState: { list: loadData("rms_residents", STARTING_RESIDENTS) },
  reducers: {
    setResidents(state, action) {
      state.list = action.payload;
      saveData("rms_residents", action.payload);
    },
    addResident(state, action) {
      state.list.push(action.payload);
      saveData("rms_residents", state.list);
    },
    deleteResident(state, action) {
      state.list = state.list.filter((r) => r.id !== action.payload);
      saveData("rms_residents", state.list);
    },
  },
});


const complaintsSlice = createSlice({
  name: "complaints",
  initialState: { list: loadData("rms_complaints", []) },
  reducers: {
    setComplaints(state, action) {
      state.list = action.payload;
      saveData("rms_complaints", action.payload);
    },
    addComplaint(state, action) {
      state.list.push(action.payload);
      saveData("rms_complaints", state.list);
    },
    updateComplaintStatus(state, action) {
      const { id, status } = action.payload;
      const c = state.list.find((c) => c.id === id);
      if (c) c.status = status;
      saveData("rms_complaints", state.list);
    },
    removeComplaintsByResident(state, action) {
      state.list = state.list.filter((c) => c.residentId !== action.payload);
      saveData("rms_complaints", state.list);
    },
  },
});


const visitorsSlice = createSlice({
  name: "visitors",
  initialState: { list: loadData("rms_visitors", []) },
  reducers: {
    setVisitors(state, action) {
      state.list = action.payload;
      saveData("rms_visitors", action.payload);
    },
    addVisitor(state, action) {
      state.list.push(action.payload);
      saveData("rms_visitors", state.list);
    },
    updateVisitorStatus(state, action) {
      const { id, status } = action.payload;
      const v = state.list.find((v) => v.id === id);
      if (v) v.status = status;
      saveData("rms_visitors", state.list);
    },
    deleteVisitor(state, action) {
      state.list = state.list.filter((v) => v.id !== action.payload);
      saveData("rms_visitors", state.list);
    },
    removeVisitorsByResident(state, action) {
      state.list = state.list.filter((v) => v.residentId !== action.payload);
      saveData("rms_visitors", state.list);
    },
  },
});


export const store = configureStore({
  reducer: {
    auth:       authSlice.reducer,
    residents:  residentsSlice.reducer,
    complaints: complaintsSlice.reducer,
    visitors:   visitorsSlice.reducer,
  },
});

export const { login, logout }                                         = authSlice.actions;
export const { setResidents, addResident, deleteResident }             = residentsSlice.actions;
export const { setComplaints, addComplaint, updateComplaintStatus,
               removeComplaintsByResident }                             = complaintsSlice.actions;
export const { setVisitors, addVisitor, updateVisitorStatus,
               deleteVisitor, removeVisitorsByResident }                = visitorsSlice.actions;
