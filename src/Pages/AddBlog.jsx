
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addBlog } from '../redux/slices/blogSlice'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

function AddBlog() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [blogDetails, setBlogDetails] = useState({
    title: '',
    body: '',
    tags: '',
    views: '',
    likes: '',
    dislikes: ''
  })

  const handleAddBlog = (e) => {

    e.preventDefault()

    const newBlog = {
      id: Date.now(),
      title: blogDetails.title,
      body: blogDetails.body,
      tags: blogDetails.tags.split(',').map(tag => tag.trim()),
      userId: 1,
      views: Number(blogDetails.views),
      reactions: {
        likes: Number(blogDetails.likes),
        dislikes: Number(blogDetails.dislikes)
      }
    }

    dispatch(addBlog(newBlog))

   Swal.fire({
    title:"Success",
    text:"Blog added successfully!!",
    icon:'success',
    confirmButtonText:'Ok'
   })

    navigate('/')

  }

  return (
    <div className='container my-5 pt-5'>

      <div className='row justify-content-center'>

        <div className='col-lg-7'>

          <div className='border rounded shadow p-4'>

            <h2 className='text-center fw-bold text-danger mb-4'>
              Add New Blog
            </h2>

            <form onSubmit={handleAddBlog}>

              {/* Blog Title */}
              <div className='mb-3'>

                <label className='form-label fw-bold'>
                  Blog Title
                </label>

                <input
                  type='text'
                  className='form-control'
                  placeholder='Enter blog title'
                  value={blogDetails.title}
                  onChange={(e) => setBlogDetails({
                    ...blogDetails,
                    title: e.target.value
                  })}
                  required
                />

              </div>

              {/* Description */}
              <div className='mb-3'>

                <label className='form-label fw-bold'>
                  Description
                </label>

                <textarea
                  className='form-control'
                  rows='6'
                  placeholder='Enter blog description'
                  value={blogDetails.body}
                  onChange={(e) => setBlogDetails({
                    ...blogDetails,
                    body: e.target.value
                  })}
                  required
                />

              </div>

              {/* Tags */}
              <div className='mb-3'>

                <label className='form-label fw-bold'>
                  Tags
                </label>

                <input
                  type='text'
                  className='form-control'
                  placeholder='technology, coding, react'
                  value={blogDetails.tags}
                  onChange={(e) => setBlogDetails({
                    ...blogDetails,
                    tags: e.target.value
                  })}
                  required
                />

                <small className='text-muted'>
                  Enter multiple tags separated by commas.
                </small>

              </div>

              {/* Views */}
              <div className='mb-3'>

                <label className='form-label fw-bold'>
                  Number of Views
                </label>

                <input
                  type='number'
                  className='form-control'
                  placeholder='Enter views'
                  min='0'
                  value={blogDetails.views}
                  onChange={(e) => setBlogDetails({
                    ...blogDetails,
                    views: e.target.value
                  })}
                  required
                />

              </div>

              {/* Likes */}
              <div className='mb-3'>

                <label className='form-label fw-bold'>
                  Number of Likes
                </label>

                <input
                  type='number'
                  className='form-control'
                  placeholder='Enter likes'
                  min='0'
                  value={blogDetails.likes}
                  onChange={(e) => setBlogDetails({
                    ...blogDetails,
                    likes: e.target.value
                  })}
                  required
                />

              </div>

              {/* Dislikes */}
              <div className='mb-3'>

                <label className='form-label fw-bold'>
                  Number of Dislikes
                </label>

                <input
                  type='number'
                  className='form-control'
                  placeholder='Enter dislikes'
                  min='0'
                  value={blogDetails.dislikes}
                  onChange={(e) => setBlogDetails({
                    ...blogDetails,
                    dislikes: e.target.value
                  })}
                  required
                />

              </div>

              {/* Buttons */}
              <div className='d-flex justify-content-between'>

                <button
                  type='button'
                  className='btn btn-secondary'
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>

                <button
                  type='submit'
                  className='btn btn-info'
                >
                  Add Blog
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  )
}

export default AddBlog
