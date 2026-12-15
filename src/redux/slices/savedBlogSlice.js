
import { createSlice } from "@reduxjs/toolkit";

const savedBlogSlice = createSlice({
  name: 'Saved',
  initialState: [],
  reducers: {
    addToSaved: (state, action) => {
      state.push(action.payload)
    },

    removeFromSaved: (state, action) => {
      return state.filter(item => item.id != action.payload)
    }
  }
})

export const { addToSaved, removeFromSaved } = savedBlogSlice.actions

export default savedBlogSlice.reducer
