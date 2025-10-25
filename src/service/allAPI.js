import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"

// add 
export const addRecipeAPI = async (reqBody) => {
    return await commonAPI("POST", `${BASEURL}/all-recipes`, reqBody)
}

//get all recipe
export const getAllRecipAPI = async () => {
    return await commonAPI("GET", `${BASEURL}/all-recipes`, (""))
}

//get a recipe
export const getARecipeAPI = async (id) => {
    return await commonAPI("GET", `${BASEURL}/all-recipes/${id}`, (""))
}

//upadte recipe
export const updateRecipeAPI = async (id, reqBody) => {
    return await commonAPI("PUT", `${BASEURL}/all-recipes/${id}`, reqBody)
}

//delete
export const deleteRecipeAPI = async (id) => {
    return await commonAPI("DELETE", `${BASEURL}/all-recipes/${id}`)
}