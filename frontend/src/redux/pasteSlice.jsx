import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";
import toast from 'react-hot-toast';

const API_URL = "http://localhost:4000/api/pastes"


export const generateNoteAI = createAsyncThunk(
  "paste/generateNoteAI",
  async (topic) => {
    const res = await axios.post("http://localhost:4000/api/generate",{ topic });
    return res.data.aiNote;
  }
)

export const fetchPastes = createAsyncThunk(
  "pastes/fetch",
  async () => {
    const res = await axios.get(API_URL);
    return res.data;
  }
)

export const addToPastes = createAsyncThunk(
  "pastes/add",
  async (paste) => {
    const res = await axios.post(API_URL,paste);
    toast.success("Notes created successfully");
    return res.data;
  }
)

export const updateToPastes = createAsyncThunk(
  "pastes/update",
  async (paste) => {
    const res = await axios.put(`${API_URL}/${paste._id}`,paste);
    toast.success("Note Updated");
    return res.data;
  }
)

export const removeFromPastes = createAsyncThunk(
  "pastes/remove",
  async(id) =>{
    await axios.delete(`${API_URL}/${id}`);
    toast.success("Note Deleted");
    return id;
  }
)

const pasteSlice = createSlice({
  name : "paste",
  initialState : {
    pastes : [],
    loading : false,
    loadingAI : false,
    aiGenerated : "",
  },
  reducers : {
    resetAllPastes : (state) => {
      state.pastes = [];
    },
  },
  extraReducers : (builder) => {  
    builder 
    // Fetch
    .addCase(fetchPastes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPastes.fulfilled, (state, action) => {
        state.loading = false;
        state.pastes = action.payload;
      })
      .addCase(fetchPastes.rejected, (state) => {
        state.loading = false;
      })

    //Add
    .addCase(addToPastes.fulfilled , (state,action) => {
      state.pastes.push(action.payload);
    })

    //update
    .addCase(updateToPastes.fulfilled,(state,action) => {
      const index = state.pastes.findIndex((p) => p._id === action.payload._id);
      if(index >= 0) {
        state.pastes[index] = action.payload;
      }
    })

    //delete
    .addCase(removeFromPastes.fulfilled,(state,action) => {
      state.pastes = state.pastes.filter((p) => p._id !== action.payload);
    })

    .addCase(generateNoteAI.pending,(state) =>{
      state.loadingAI = true;
    })
    .addCase(generateNoteAI.fulfilled,(state,action) => {
      state.loadingAI = false;
      state.aiGenerated = action.payload;
    })
    .addCase(generateNoteAI.rejected,(state) => {
      state.loadingAI = false;    
    })
  }
})

export const { resetAllPastes } = pasteSlice.actions;
export default pasteSlice.reducer;