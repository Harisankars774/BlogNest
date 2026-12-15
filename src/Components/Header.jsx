
import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';

function Header() {
  const details="BlogNest is a blogging platform designed to bring readers and writers together. Explore blogs on different topics, share your thoughts, and discover new ideas. Our goal is to make reading, writing, and managing blogs simple and enjoyable for everyone."
  return (
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'#3D405B'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
             <Link to={'/'}><img src='https://thumbs.dreamstime.com/b/blog-management-icon-blog-management-147967518.jpg' width={'60px'} alt='no'/></Link>
          </IconButton>
         
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           <Link to={'/'} style={{color:'white',textDecoration:'none'}}> BLOGNEST</Link>
          </Typography>
            <Button color="inherit"><Link to={'/'} className='text-light text-decoration-none'>Home</Link></Button>
            <Button color="inherit"><Link to={'/saved'} className='text-light text-decoration-none mx-3'> Saved</Link></Button>
            
          <Tooltip title={details}><Button color="inherit">About Us</Button></Tooltip>  
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header