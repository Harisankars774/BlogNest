
import React, { useEffect } from 'react'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllBlogs, searchBlog } from '../redux/slices/blogSlice';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Home() {

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAllBlogs())
  }, [])

  const { loading, allBlogs } = useSelector(state => state.blogReducer)

  return (
    <>
      {
        loading ?

          <div>
            <h1 className='text-center'>Loading</h1>
          </div>

          :  

          <div>
            <h1 className='text-center fw-bold fs-2 pt-5 mt-5  text-danger'>
              Our Blogs
            </h1>

            <div className='d-flex justify-content-center align-items-center mt-4'>
              <input
                type='text'
                placeholder='Search blogs by title'
                className='form-control w-25'
                onChange={(e) => dispatch(searchBlog(e.target.value))}
              />

              <Link to={'/add-blog'} className='ms-2 btn btn-info'>
                Add Blog  <FontAwesomeIcon icon={faPlus}/>
              </Link>
            </div>

            <div className='row mt-5 p-5'>

              {
                allBlogs?.length > 0 ?

                  allBlogs.map((blog) => (

                    <div className='col-4 my-2' key={blog.id}>

                      <Card className='rounded shadow p-2 h-100'>

                        <Card.Body className='text-center'>

                          <Card.Title className='fw-bold'>
                            {blog?.title}
                          </Card.Title>

                          

                       

                          <Link
                            to={`/blog-details/${blog.id}`}
                            className='btn btn-info'
                          >
                             Details
                          </Link>

                        </Card.Body>

                      </Card>

                    </div>
                  ))

                  :

                  <div>
                    <h1>No Blogs</h1>
                  </div>
              }

            </div>
          </div>
      }
    </>
  )
}

export default Home
