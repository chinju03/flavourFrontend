import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Stack, TextField, Typography } from '@mui/material';
import RecipePreview from '../components/RecipePreview';

function RecipeP({ userInput, setUserInput, setIsRecipeId }) {

    return (
        <>
            <Box sx={{
                display: 'flex',
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundImage: "url('https://png.pngtree.com/background/20250102/original/pngtree-antique-cooking-recipe-template-background-picture-image_15994263.jpg')",
                backgroundPosition: "bottom",
                backgroundSize: "cover",
                '& > :not(style)': {
                    m: 5,
                    width: 800,
                    minHeight: 400,
                }
            }}>
                <Paper elevation={3} sx={{
                    textAlign: "center",
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: "#F5F5DC"
                }}>
                    <Typography variant='h6' gutterBottom>
                        Add New Recipe
                    </Typography>

                    <Stack spacing={2} >
                        <TextField label="Recipe Name" variant="standard" id="recipe-name" value={userInput.name} onChange={(e) => setUserInput({ ...userInput, name: e.target.value })} />
                        <TextField label="Recipe Type" variant="standard" id="recipe-type" value={userInput.type} onChange={(e) => setUserInput({ ...userInput, type: e.target.value })} />
                        <TextField label="Recipe ImageURL" variant="standard" id="recipe-image" value={userInput.image} onChange={(e) => setUserInput({ ...userInput, image: e.target.value })} />
                        <TextField label="Ingredients" variant="standard" id="recipe-ing" multiline rows={3} value={userInput.ingred} onChange={(e) => setUserInput({ ...userInput, ingred: e.target.value })} />
                        <TextField label="Instructions" variant="standard" id="recipe-inst" multiline rows={3} value={userInput.instruct} onChange={(e) => setUserInput({ ...userInput, instruct: e.target.value })} />
                        <RecipePreview userInput={userInput} setIsRecipeId={setIsRecipeId} />
                    </Stack>
                </Paper>
            </Box>
        </>
    )
}

export default RecipeP