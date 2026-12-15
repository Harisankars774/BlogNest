
import React from 'react'
import Card from 'react-bootstrap/Card';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { removeFromSaved } from '../redux/slices/savedBlogSlice'

function SavedBlogs() {

  const saved = useSelector(state => state.savedBlogReducer)
  const dispatch = useDispatch()

  const handleDeletion = (blog) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      dispatch(removeFromSaved(blog.id))
    }
  }

  return (
    <>

      <div>

        {
          saved?.length > 0 ?

            <>
              <h1 className='text-center fw-bold fs-2 pt-5 mt-5 text-danger'>
                Saved Blogs
              </h1>

              <div className='row mt-5 p-5'>

                {
                  saved.map((blog) => (

                    <div className='col-4 my-2' key={blog.id}>

                      <Card className='rounded shadow p-2 h-100'>

                        <Card.Body className='text-center'>

                          <Card.Title className='fw-bold'>
                            {blog?.title}
                          </Card.Title>

                          <Card.Text>
                            <strong>Views: </strong>
                            {blog?.views}
                          </Card.Text>

                         <div className='d-flex justify-content-evenly'>
                            <Link
                              to={`/blog-details/${blog.id}`}
                              className='btn btn-info me-2'
                            >
                              View Details
                            </Link>
  
                            <button
                              className='btn btn-danger'
                              onClick={() => handleDeletion(blog)}
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </button>
                         </div>

                        </Card.Body>

                      </Card>

                    </div>
                  ))
                }

              </div>
            </>

            :

            <div className='text-center pt-5 mt-5'>
              <h1>No Saved Blogs</h1>
            </div>
        }

      </div>

    </>
  )
}

export default SavedBlogs
