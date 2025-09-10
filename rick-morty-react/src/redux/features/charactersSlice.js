// redux/charactersSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { rm } from "../../api/rm";

export const fetchAllCharacters = createAsyncThunk(
  "characters/fetchAll",
  async () => {
    let results = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const { data } = await rm.get("/character", { params: { page } });
      results = [...results, ...data.results];
      page++;
      hasMore = page <= data.info.pages;
    }

    return results;
  }
);

const charactersSlice = createSlice({
  name: "characters",
  initialState: {
    all: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCharacters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.all = action.payload;
      })
      .addCase(fetchAllCharacters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default charactersSlice.reducer;
