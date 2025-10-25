import React from 'react'
import { Box, Button, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <>
      <section style={{
        backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/032/020/093/large_2x/baking-background-ingredients-for-biscuits-on-a-rustic-background-photo.jpg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        overflowX: "hidden",
        width: "100%",
        height: "450px",
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <div style={{
          position: "absolute",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          width: "100%",
          height: "78%",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",


        }} >
          <Typography sx={{ color: "white", fontSize:"50px" }}>RecipeHut <br/><span style={{fontSize:"23px",color:"#F5F5DC"}}>Cook. Share. Inspire</span> </Typography> 
          
        </div>
      </section>
  
      <section style={{ backgroundImage:"url('https://static.vecteezy.com/system/resources/previews/015/159/017/non_2x/recipe-chalkboard-doodle-drawing-template-design-food-culinary-book-page-icon-isolated-on-white-background-cooking-concept-vector.jpg')" , backgroundPosition: "center"}}>
        <Container sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 6,
          textAlign: "center",
          maxWidth: "800px",
        }}>
          <Grid sx={{ backgroundColor: "#F5F5DC", borderRadius: "2px", p: "5px" }}>
            
            <Typography variant='h4' gutterBottom sx={{ fontWeight: "bold", color: "#8B4513" }}> About RecipeHut</Typography>
            <Typography variant="body1" sx={{ fontSize: "1.1rem", color: "#4B3E2A", lineHeight: 1.8 }}>
              Welcome to <strong>RecipeHut</strong> — your cozy corner of culinary creativity! 🍳✨
              Here, you can <strong>share your special recipes</strong> with the world — from treasured
              family secrets to your own unique creations. Whether it's a traditional dish or a bold
              new experiment, RecipeHut is the place to <strong>let the world taste your passion</strong>.
              <br /><br />
              Join our community of food lovers, exchange cooking ideas, and inspire others to try
              something new — because every recipe tells a story, and yours deserves to be shared. ❤️
            </Typography>

          </Grid>



        </Container>
      </section>
      <section style={{
        backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/032/020/093/large_2x/baking-background-ingredients-for-biscuits-on-a-rustic-background-photo.jpg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        overflowX: "hidden",
        width: "100%",
        height: "50px"
      }}>

      </section>
      <section style={{ backgroundColor: "#F5F5DC" }}>
        <Container sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 6,
        }}>

          <Grid container spacing={4} justifyContent="center" sx={{
            backgroundImage: "url('https://png.pngtree.com/background/20250102/original/pngtree-antique-cooking-recipe-template-background-picture-image_15994263.jpg')",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            width: "100%",
            height: "300px",
            paddingTop: "60px"
          }}>
            <Grid  >
              <Card sx={{ textAlign: "center", boxShadow: 4, boxRadius: 3, p: 2, width: 250, height: 180, }}>
                <CardContent>
                  <Typography variant='h6' gutterBottom>
                    Add Your Recipes Here
                  </Typography>
                  <Link to={'/recipe'}>
                    <button style={{ color: "#a33412ff" }} className='btn'>
                      Add Recipes
                    </button>
                  </Link>
                </CardContent>
              </Card>
            </Grid>
            <Grid >
              <Card sx={{ textAlign: "center", boxShadow: 4, boxRadius: 3, p: 4, width: 250, height: 180, }}>
                <Typography variant='h6' gutterBottom>
                  View All Recipes
                </Typography>
                <Link to={'/viewrecipe'}>
                  <button style={{ color: "#a33412ff", marginTop: '28px' }} className='btn'>
                    View Recipes
                  </button>
                </Link>
              </Card>
            </Grid>
          </Grid>

        </Container>
      </section>
    </>
  )
}

export default LandingPage