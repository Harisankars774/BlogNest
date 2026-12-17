
import React from 'react'
import Card from 'react-bootstrap/Card'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faBookmark } from '@fortawesome/free-solid-svg-icons'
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
    <div style={{ backgroundColor: '#f3efff', minHeight: '100vh' }} className="py-5">

      <div className="container">

        <h1 className="text-center fw-bold mb-2" style={{ color: '#5426bd' }}>
          <FontAwesomeIcon icon={faBookmark} className="me-3" />
          Saved Blogs
        </h1>

        <p className="text-center text-secondary mb-5">
          Your favorite stories, all in one place.
        </p>

        {
          saved?.length > 0 ?

            <div className="row g-4">

              {
                saved.map((blog) => (

                  <div className="col-lg-4 col-md-6" key={blog.id}>

                    <Card
                      className="h-100 border-0 rounded-4 shadow-sm"
                      style={{ transition: '0.3s' }}
                    >

                      <Card.Body className="p-4 d-flex flex-column">

                        <Card.Title
                          className="fw-bold mb-3"
                          style={{ color: '#5426bd', minHeight: '50px' }}
                        >
                          {blog?.title}
                        </Card.Title>

                       

                        <div className="d-flex justify-content-between align-items-center mt-auto">

                          <Link
                            to={`/blog-details/${blog.id}`}
                            className="btn text-white px-3"
                            style={{ backgroundColor: '#6336d5' }}
                          >
                            View Details
                          </Link>

                          <button
                            className="btn btn-outline-danger"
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

            :

            <div className="text-center bg-white rounded-4 shadow-sm p-5">

              <FontAwesomeIcon
                icon={faBookmark}
                size="3x"
                style={{ color: '#a78bfa' }}
                className="mb-3"
              />

              <h3 className="fw-bold" style={{ color: '#5426bd' }}>
                No Saved Blogs
              </h3>

              <p className="text-secondary mb-4">
                You haven't saved any blogs yet. Explore blogs and save your favorites!
              </p>

              <Link
                to="/"
                className="btn text-white px-4"
                style={{ backgroundColor: '#6336d5' }}
              >
                Explore Blogs
              </Link>

            </div>
        }

      </div>

    </div>
  )
}

export default SavedBlogs
