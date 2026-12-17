
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faThumbsUp,
  faThumbsDown,
  faBookmark
} from '@fortawesome/free-solid-svg-icons'
import {
  updateLikes,
  updateDislikes,
  
} from '../redux/slices/blogSlice'
import { addToSaved } from '../redux/slices/savedBlogSlice'
import Swal from 'sweetalert2'

function BlogDetails() {

  const saved = useSelector(state => state.savedBlogReducer)

  const { id } = useParams()
  const dispatch = useDispatch()

  const { allBlogs } = useSelector(state => state.blogReducer)

  const [blog, setBlog] = useState({})

  useEffect(() => {
    setBlog(allBlogs?.find(item => item.id == id))
  }, [allBlogs, id])

  const handleLike = () => {
    dispatch(updateLikes(id))
  }

  const handleDislike = () => {
    dispatch(updateDislikes(id))
  }

  const handleSaveBlog = () => {

    const alreadySaved = saved?.find(item => item.id == blog.id)

    if (alreadySaved) {
      Swal.fire({
        title: 'Sorry',
        text: 'Blog already saved',
        icon: 'error',
        confirmButtonText: 'ok'
      })
    }
    else {
      dispatch(addToSaved(blog))

      Swal.fire({
        title: 'Success',
        text: 'Blog saved!',
        icon: 'success',
        confirmButtonText: 'ok'
      })
    }
  }

 
  return (
    <div className='container my-5 pt-5'>

      <div className='row justify-content-center'>

        <div className='col-lg-9'>

          <div className='border rounded shadow p-4'>

            <h2 className='fw-bold text-center'>
              {blog?.title}
            </h2>

            <hr />

            <h5 className='fw-bold mt-4'>Description:</h5>

            <p className='fs-5'>
              {blog?.body}
            </p>

            <hr />

            <p>
              <strong>Tags: </strong>
              {blog?.tags?.join(', ')}
            </p>

            <p>
              <strong>Author ID: </strong>
              {blog?.userId}
            </p>

            {/* Like and Dislike buttons */}
            <div className='d-flex gap-3 mt-4'>

              <button
                className='btn btn-outline-success'
                onClick={handleLike}
              >
                <FontAwesomeIcon icon={faThumbsUp} className='me-2' />
                {blog?.reactions?.likes}
              </button>

              <button
                className='btn btn-outline-danger'
                onClick={handleDislike}
              >
                <FontAwesomeIcon icon={faThumbsDown} className='me-2' />
                {blog?.reactions?.dislikes}
              </button>

            </div>

            {/* Other buttons */}
            <div className='d-flex flex-wrap gap-3 mt-4'>

              <button
                className='btn btn-warning'
                onClick={handleSaveBlog}
              >
                <FontAwesomeIcon icon={faBookmark} className='me-2' />
                Save Blog
              </button>

              <Link to={`/edit-blog/${id}`} className='btn btn-secondary'>
                Edit Blog
              </Link>

             

              <Link to='/' className='btn btn-info'>
                Back to Home
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default BlogDetails 
