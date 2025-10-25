import { Box, Grid, Paper, Stack, Typography, Button, Divider } from '@mui/material'
import React, { useEffect } from 'react'
import Edit from '../components/Edit'
import { deleteRecipeAPI, getAllRecipAPI } from '../service/allAPI'

function ViewRecipe({ recipeId, setUserInput, userInput }) {
  const getAllRecipe = async () => {
    const result = await getAllRecipAPI()
    setUserInput(result.data)
  }
  useEffect(() => {
    getAllRecipe()
  }, [userInput])

  const deleteRecipe = async (id) => {
    const result = await deleteRecipeAPI(id)
    console.log(result);
    getAllRecipe()
  }
  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", p: 3, backgroundColor: "#F5F5DC" }}>

        <Typography variant='h4' sx={{ mb: 2 }} >
          Recipes
        </Typography>
        <Grid container spacing={2} justifyContent="center" alignItems="stretch" sx={{ maxWidth: "1000px", m: "auto" }}>
          {userInput?.length > 0 ?
            userInput.map((r, index) => (
              <Paper elevation={4} sx={{
                p: 2,
                borderRadius: 3,
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                justifyContent: "space-between",
                gap:2,
                overflow: "hidden"
              }}>
                <Grid key={index}  >

                  <Box sx={{ flex: 1, pr: 2, maxWidth: "100%", minHeight:50}}>
                    <Typography variant='h6'>{r?.name}</Typography>
                    <Typography variant="subtitle1" color="text.secondary">{r?.type}</Typography>
                    <Typography variant="body2">
                      <strong>Ingredients:</strong>{r?.ingred}
                    </Typography>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body2" sx={{ minHeight: 100, whiteSpace: "pre-line" }}>
                      <strong>Instructions:</strong> {r?.instruct}</Typography>
                    <Stack spacing={1} direction="row" justifyContent="center" sx={{ mt: 2 }}>
                      <Edit recipeId={r?.id} />
                      <Button variant="contained" sx={{ backgroundColor: "red" }} onClick={() => deleteRecipe(r?.id)}>
                        Delete
                      </Button>
                    </Stack>
                  </Box>
                </Grid>
                <Grid>
                  {r?.image && (
                    <Box sx={{
                      minWidth: "150%",
                      minHeight:50,
                      display:"block",
                      borderRadius: 2,
                      objectFit: "cover",
                      margin: "0 auto",
                      
                    }}>
                      <img src={r?.image} alt="" style={{width:"100%" }} />
                    </Box>
                  )}
                </Grid>
              </Paper>
            ))
            : (
              <Typography>No Recipe Found</Typography>
            )}

        </Grid>

      </Box >
    </>
  )
}

export default ViewRecipe