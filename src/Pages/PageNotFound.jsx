import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div style={{height:'100vh'}} className='d-flex flex-column justify-content-center align-items-center'>
        <img src='https://assets-v2.lottiefiles.com/a/aea0ec18-2f69-11ee-9f59-6761e0238f66/bB7STQsPRF.gif'/>
        <h1 className='my-3'>Looks Like you're Lost</h1>
        <Link to={'/'} style={{backgroundColor:'black'}} className='btn text-light my-3'>Back to Home</Link>
    </div>
  )
}

export default Pnf  