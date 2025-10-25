import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import RecipeP from './Pages/RecipeP'
import Header from './components/Header'
import Footer from './components/Footer'
import ViewRecipe from './Pages/ViewRecipe'



function App() {
   const [recipeId, setIsRecipeId] = useState("")
   const [userInput, setUserInput] = useState({
        name:"",
        type:"",
        ingred:"",
        instruct:"",
        image: ""
    })
  
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/recipe' element={<RecipeP setIsRecipeId={setIsRecipeId} userInput={userInput} setUserInput={setUserInput}/>}/>
      <Route path='/viewrecipe' element={<ViewRecipe recipeId={recipeId} userInput={userInput} setUserInput={setUserInput}/>}/>
    </Routes>
    <Footer/>
   
      
    </>
  )
}

export default App
