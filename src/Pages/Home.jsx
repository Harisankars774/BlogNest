import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getAllBlogs, removeBlog, searchBlog } from '../redux/slices/blogSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

function Home() {

  const dispatch = useDispatch()
  const { allBlogs, dummyAllBlogs } = useSelector(state => state.blogReducer)

  useEffect(() => {
    dispatch(getAllBlogs())
  }, [dispatch])

  return (
    <div>

      {/* Hero Section */}
      <div
        style={{
          height: '100vh',
          background: 'url(/real.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
      </div>  

      {/* Marquee Section */}
      <div className='bg-primary text-white py-2'>
        <marquee>
          Welcome to BlogNest - Explore, Read and Share Your Thoughts!
        </marquee>
      </div>

      {/* Our Blogs Section */}
      <div className='container py-5'>

        <h2 className='text-center fw-bold mb-4'>
          Our Blogs
        </h2>

        {/* Search and Add Blog */}
        <div className='d-flex justify-content-center my-4'>

          <input
            type='text'
            className='form-control w-25'
            placeholder='Search blogs...'
            onChange={(e) => dispatch(searchBlog(e.target.value))}
          />

          <Link to='/add-blog' className='btn btn-primary ms-4'>
           <FontAwesomeIcon className='me-2' icon={faPlus} /> Add Blog
          </Link>

        </div>

        {/* Blog Cards */}
        <div className='row '>

          {allBlogs?.length > 0 ? (
            allBlogs.map((blog) => (
              <div className='col-md-4 mb-4' key={blog.id}>

                <div className='card shadow-sm h-100'>

                  <div className='card-body d-flex flex-column'>

                    <h5 className='card-title fw-bold mb-4'>
                      {blog.title}
                    </h5>

                    <div className='d-flex justify-content-center'>
                       <Link
                      to={`/blog-details/${blog.id}`}
                      className='btn btn-primary mt-auto'
                    >
                      Details
                    </Link>

                    <button onClick={()=>dispatch(removeBlog(blog?.id))} className='btn btn-danger ms-5'>
                      Remove blog
                    </button>
                      </div>

                  </div>

                </div>

              </div>
            ))
          ) : (
            <div className='text-center'>
              No blogs found
            </div>
          )}

        </div>

      </div>

    </div>
  )
}

export default Home