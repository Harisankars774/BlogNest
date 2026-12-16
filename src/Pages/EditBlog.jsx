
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
    <div style={{ backgroundColor: '#f3efff', minHeight: '100vh' }} className="py-5">

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-8 col-md-10">

            <div className="bg-white p-4 p-md-5 rounded-4 shadow">

              <h2 className="text-center mb-2 fw-bold" style={{ color: '#5426bd' }}>
                Edit Your Blog
              </h2>

              <p className="text-center text-secondary mb-4">
                Make changes and update your story.
              </p>

              <form onSubmit={handleUpdate}>

                <label className="form-label fw-semibold">Blog Title</label>
                <input
                  className="form-control mb-4 py-2"
                  placeholder="Enter blog title"
                  value={blog.title}
                  onChange={e => setBlog({ ...blog, title: e.target.value })}
                  required
                />

                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control mb-4"
                  placeholder="Enter description"
                  rows="6"
                  value={blog.body}
                  onChange={e => setBlog({ ...blog, body: e.target.value })}
                  required
                />

                <label className="form-label fw-semibold">Tags</label>
                <input
                  className="form-control mb-4 py-2"
                  placeholder="Enter tags separated by commas"
                  value={blog.tags}
                  onChange={e => setBlog({ ...blog, tags: e.target.value })}
                />

                <label className="form-label fw-semibold">User ID</label>
                <input
                  type="number"
                  className="form-control mb-4 py-2"
                  placeholder="Enter user ID"
                  value={blog.userId}
                  onChange={e => setBlog({ ...blog, userId: e.target.value })}
                  required
                />

                <div className="d-flex justify-content-center gap-3 mt-3">

                  <button
                    type="submit"
                    className="btn text-white px-4 py-2 fw-semibold"
                    style={{ backgroundColor: '#6336d5' }}
                  >
                    Update Blog
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4 py-2"
                    onClick={() => navigate(`/blog-details/${id}`)}
                  >
                    Cancel
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default EditBlog
