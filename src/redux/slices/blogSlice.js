
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllBlogs = createAsyncThunk(
  "Blogs/getAllBlogs",
  async () => {
    const result = await axios.get("https://dummyjson.com/posts");
    return result.data.posts;
  }
);

// Edit Blog API
export const updateBlog = createAsyncThunk(
  "Blogs/updateBlog",
  async ({ id, blogDetails }) => {
    const result = await axios.put(
      `https://dummyjson.com/posts/${id}`,
      blogDetails
    );
    return result.data;
  }
);

const blogSlice = createSlice({

  name: "Blogs",

  initialState: {
    loading: true,
    allBlogs: [],
    dummyAllBlogs: [],
    addedBlogs: [],
    error: ''
  },

  reducers: {

    searchBlog: (state, action) => {
      state.allBlogs = state.dummyAllBlogs.filter(blog =>
        blog.title.toLowerCase().includes(action.payload.toLowerCase())
      );
    },

    addBlog: (state, action) => {
      state.addedBlogs.push(action.payload);
      state.allBlogs.push(action.payload);
      state.dummyAllBlogs.push(action.payload);
    },

    removeBlog:(state,action)=>
    {
       state.allBlogs=state.allBlogs.filter(item=>item?.id!=action.payload)
         state.dummyAllBlogs=state.dummyAllBlogs.filter(item=>item?.id!=action.payload)
    
      },

    updateLikes: (state, action) => {
      const blog = state.allBlogs.find(
        item => item.id == action.payload
      );

      if (blog) {
        blog.reactions.likes += 1;
      }
    },

    updateDislikes: (state, action) => {
      const blog = state.allBlogs.find(
        item => item.id == action.payload
      );

      if (blog) {
        blog.reactions.dislikes += 1;
      }
    }

  },

  extraReducers: (builder) => {

    builder

      .addCase(getAllBlogs.pending, (state) => {
        state.loading = true;
      })

      builder.addCase(getAllBlogs.fulfilled, (state, action) => {
        state.loading = false;

        state.allBlogs = [...action.payload, ...state.addedBlogs];

        state.dummyAllBlogs = [...action.payload, ...state.addedBlogs];
      })

      builder.addCase(getAllBlogs.rejected, (state) => {
        state.loading = false;
      })

      // Update Blog

      builder.addCase(updateBlog.pending, (state) => {
        state.loading = true;
        state.error = '';
      })

      builder.addCase(updateBlog.fulfilled, (state, action) => {
        state.loading = false;

        state.allBlogs = state.allBlogs.map(blog =>
          blog.id == action.payload.id
            ? { ...blog, ...action.payload }
            : blog
        );

        state.dummyAllBlogs = state.dummyAllBlogs.map(blog =>
          blog.id == action.payload.id
            ? { ...blog, ...action.payload }
            : blog
        );

        state.addedBlogs = state.addedBlogs.map(blog =>
          blog.id == action.payload.id
            ? { ...blog, ...action.payload }
            : blog
        );
      })

      builder.addCase(updateBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

  }

})

export const {
  searchBlog,
  addBlog,
  removeBlog,  
  updateLikes, 
  updateDislikes
} = blogSlice.actions;

export default blogSlice.reducer
