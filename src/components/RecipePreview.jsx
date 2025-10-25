import React from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Card, CardContent, Stack } from '@mui/material';
import { addRecipeAPI } from '../service/allAPI';
import Swal from 'sweetalert2'

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight:"80vh",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    overflowY:'auto',
    scrollbarWidth:'thin'
    
};

function RecipePreview({ userInput, setIsRecipeId }) {
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleAddRecipe = async () => {
        const { name, type, ingred, instruct,image } = userInput
        if (name && type && ingred && instruct && image) {
            const result = await addRecipeAPI(userInput)
            console.log(result);
            setIsRecipeId(result.data.id)
            
            Swal.fire({
                title: "Good job!",
                text: "Recipe Added Successfully",
                icon: "success",
                confirmButtonText: 'Back'
            });
            handleClose();
        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Recipe Added Failed!",
                confirmButtonText: 'Back'
            });
            handleClose();
        }
    }

    return (
        <>
                <Button onClick={handleOpen} variant='contained' type='submit' sx={{ color: "#a33412ff", backgroundColor: "white" }}>Add </Button>
                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                    
                >
                    <Box sx={style}>
                        <Typography id="modal-modal-title" variant="h6" component="h2">
                            Recipe Preview
                        </Typography>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{userInput.name}</Typography>
                                <Typography variant="h6">{userInput.type}</Typography>
                                <Typography variant='h6'>{userInput.image}</Typography>
                                <Typography variant="body2"><strong>Ingredients:</strong><br/>{userInput.ingred}</Typography>
                                <Typography variant="body2"><strong>Instructions:</strong><br/>{userInput.instruct}</Typography>
                            </CardContent>
                        </Card>
                        <Stack spacing={1} direction="row" justifyContent="center" sx={{ mt: 2 }}>
                            <Button onClick={handleAddRecipe} variant="contained" color="warning" >
                                Save
                            </Button>
                            <Button variant="outlined" onClick={() => setOpen(false)}>
                                Cancel
                            </Button>
                        </Stack>
                    </Box>
                </Modal>
            


        </>
    )
}

export default RecipePreview