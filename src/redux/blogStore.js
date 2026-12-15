
import { configureStore } from "@reduxjs/toolkit";
import blogSlice from './slices/blogSlice'
import savedBlogSlice from './slices/savedBlogSlice'
const blogStore = configureStore({
  reducer: {
    blogReducer: blogSlice,
    savedBlogReducer:savedBlogSlice
  }
})

export default blogStore
