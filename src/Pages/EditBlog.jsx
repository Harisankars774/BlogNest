
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateBlog } from '../redux/slices/blogSlice'

function EditBlog() {

  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { allBlogs } = useSelector(state => state.blogReducer)

  const [blog, setBlog] = useState({
    title: '',
    body: '',
    tags: '',
    userId: ''
  })

  useEffect(() => {
    const data = allBlogs.find(item => item.id == id)

    if (data) {
      setBlog({
        title: data.title,
        body: data.body,
        tags: data.tags.join(', '),
        userId: data.userId
      })
    }
  }, [allBlogs, id])

  const handleUpdate = async (e) => {
    e.preventDefault()

    const result = await dispatch(updateBlog({
      id,
      blogDetails: {
        ...blog,
        tags: blog.tags.split(',').map(tag => tag.trim()),
        userId: Number(blog.userId)
      }
    }))

    if (updateBlog.fulfilled.match(result)) {
      navigate(`/blog-details/${id}`)
    }
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Edit Blog</h2>

      <form onSubmit={handleUpdate}>

        <label className="form-label">Blog Title</label>
        <input
          className="form-control mb-3"
          placeholder="Enter blog title"
          value={blog.title}
          onChange={e => setBlog({ ...blog, title: e.target.value })}
          required
        />

        <label className="form-label">Description</label>
        <textarea
          className="form-control mb-3"
          placeholder="Enter description"
          rows="5"
          value={blog.body}
          onChange={e => setBlog({ ...blog, body: e.target.value })}
          required
        />

        <label className="form-label">Tags</label>
        <input
          className="form-control mb-3"
          placeholder="Enter tags separated by commas"
          value={blog.tags}
          onChange={e => setBlog({ ...blog, tags: e.target.value })}
        />

        <label className="form-label">User ID</label>
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Enter user ID"
          value={blog.userId}
          onChange={e => setBlog({ ...blog, userId: e.target.value })}
          required
        />

        <button type="submit" className="btn btn-primary">
          Update Blog
        </button>

      </form>

    </div>
  )
}

export default EditBlog
