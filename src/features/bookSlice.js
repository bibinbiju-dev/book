import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  readingList: [],
};

const bookSlice = createSlice({
  name: "books",

  initialState,

  reducers: {
    addBook: (state, action) => {
      const exists = state.readingList.some(
        (book) => book.key === action.payload.key,
      );

      if (!exists) {
        state.readingList.push(action.payload);
      }
    },

    removeBook: (state, action) => {
      state.readingList = state.readingList.filter(
        (book) => book.key !== action.payload,
      );
    },

    clearBooks: (state) => {
      state.readingList = [];
    },
  },
});

export const { addBook, removeBook, clearBooks } = bookSlice.actions;

export default bookSlice.reducer;
