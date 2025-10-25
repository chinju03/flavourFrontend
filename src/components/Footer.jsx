import { Box, Typography } from '@mui/material'
import React from 'react'

function Footer() {
  return (
    <>
      <Box sx={{
        backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/032/020/093/large_2x/baking-background-ingredients-for-biscuits-on-a-rustic-background-photo.jpg')",
        backgroundPosition: "bottom",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        overflowX: "hidden",
        width: "100%",
        height: "70px",
        textAlign: "center"
        
      }}>

        <Typography variant="body2" sx={{ color: "#F5F5DC" , fontSize:"20px", fontWeight:"500px", p:"20px" }}>
          © 2025 RecipeHut
        </Typography>

      </Box>
    </>
  )
}

export default Footer