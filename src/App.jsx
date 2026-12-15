
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'

import Header from './Components/Header'
import Footer from './Components/Footer'
import BlogDetails from './Pages/BlogDetails'
import AddBlog from './Pages/AddBlog'
import EditBlog from './Pages/EditBlog'
import PageNotFound from './Pages/PageNotFound'
import SavedBlogs from './Pages/SavedBlogs'

function App() {

  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/blog-details/:id' element={<BlogDetails />} />
        <Route path='/add-blog' element={<AddBlog />} />
        <Route path='/edit-blog/:id' element={<EditBlog />} />
        <Route path='/*' element={<PageNotFound />} />
       <Route path='/saved' element={<SavedBlogs/>} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
