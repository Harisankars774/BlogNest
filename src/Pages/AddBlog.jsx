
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
      views: 0,
      reactions: {
        likes: Number(blogDetails.likes),
        dislikes: Number(blogDetails.dislikes)
      }
    }

    dispatch(addBlog(newBlog))

    Swal.fire({
      title: "Success",
      text: "Blog added successfully!!",
      icon: 'success',
      confirmButtonText: 'Ok'
    })

    navigate('/')

  }

  return (
    <div
      className='container-fluid py-5'
      style={{ backgroundColor: '#F8F9FA', minHeight: '100vh' }}
    >

      <div className='container my-4'>

        {/* Heading */}
        <div className='text-center mb-4'>

          <p className='text-primary fw-bold mb-2'
            style={{ letterSpacing: '3px', fontSize: '13px' }}>
            SHARE YOUR THOUGHTS
          </p>

          <h1 className='fw-bold text-dark mb-3'>
            Create a New Blog
          </h1>

          <div className='mx-auto bg-primary rounded'
            style={{ width: '70px', height: '4px' }}>
          </div>

          <p className='text-secondary mt-3'>
            Write something interesting and share it with the world.
          </p>

        </div>

        <div className='row justify-content-center'>

          <div className='col-lg-7 col-md-9'>

            <div className='bg-white rounded-3 shadow-sm border-0 p-4 p-md-5'>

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
                <div className='mb-4'>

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
                <div className='d-flex justify-content-between align-items-center mt-4'>

                  <button
                    type='button'
                    className='btn btn-secondary px-4'
                    onClick={() => navigate('/')}
                  >
                    Cancel
                  </button>

                  <button
                    type='submit'
                    className='btn btn-primary px-4'
                  >
                    Add Blog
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

export default AddBlog
