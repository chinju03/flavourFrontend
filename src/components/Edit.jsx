import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Card, CardContent, Stack, TextField } from '@mui/material';
import { getARecipeAPI, updateRecipeAPI } from '../service/allAPI';
import Swal from 'sweetalert2'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight:"80vh",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'auto',
  scrollbarWidth: 'thin'
};

function Edit({ recipeId }) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
    getARecipe()
  }
  const handleClose = () => setOpen(false);
  console.log(recipeId);

  const [userInput, setUserInput] = useState({
    name: "",
    type: "",
    ingred: "",
    instruct: "",
    image: ""
  })
  const getARecipe = async () => {
    const result = await getARecipeAPI(recipeId)
    console.log(result);
    setUserInput(result.data)
  }

  const updateRecipe = async () => {
    try {
      const result = await updateRecipeAPI(recipeId, userInput)
      console.log(result);

      if (result.status === 200) {
        setUserInput(result.data)
        Swal.fire({
          title: "Success",
          text: "Recipe updated",
          icon: "success",
          confirmButtonText: 'Back'
        });
        handleClose();
      } else {
        Swal.fire({
          title: "Error",
          text: "Recipe Updating Fail",
          icon: "Error",
          confirmButtonText: 'Back'
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Success",
        text: "Recipe updated",
        icon: "success",
        confirmButtonText: 'Back'
      });
    }
  }



  return (
    <>
      <div>

        <Button onClick={handleOpen} variant='contained' type='submit' sx={{ color: "#a33412ff", backgroundColor: "white" }}>Edit</Button>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Edit Recipe
            </Typography>
            <Card>
              <CardContent>
                <Stack spacing={3}>
                  <TextField variant="standard" label="RecipeName " value={userInput.name} onChange={(e) => setUserInput({ ...userInput, name: e.target.value })} />
                  <TextField variant="standard" label="RecipeTitle" value={userInput.type} onChange={(e) => setUserInput({ ...userInput, type: e.target.value })} />
                  <TextField label="Recipe ImageURL" variant="standard" id="recipe-image" value={userInput.image} onChange={(e) => setUserInput({ ...userInput, image: e.target.value })} />
                  <TextField variant="standard" label="RecipeIngredients" multiline rows={3} value={userInput.ingred} onChange={(e) => setUserInput({ ...userInput, ingred: e.target.value })} />
                  <TextField variant="standard" label="Instruction" multiline rows={3} value={userInput.instruct} onChange={(e) => setUserInput({ ...userInput, instruct: e.target.value })} />
                </Stack>
              </CardContent>
            </Card>
            <Stack spacing={1} direction="row" justifyContent="center" sx={{ mt: 2 }}>
              <Button onClick={updateRecipe} variant="contained" sx={{ color: "#a33412ff", backgroundColor: "white" }} >
                Update
              </Button>
              <Button variant="contained" sx={{ backgroundColor: "white", color: "orange" }} onClick={() => setOpen(false)}>
                Cancel
              </Button>
            </Stack>
          </Box>
        </Modal>
      </div>
    </>
  )
}

export default Edit