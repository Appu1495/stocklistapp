import { ADD_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT } from "./action"

const initialState = {
    products : []
}

const prodcutReducer = (state=initialState,action)=>{
    switch(action.type){
        case ADD_PRODUCT:
            return {
                ...state,
                products :[...state.products,action.payload]
            }
          
        case DELETE_PRODUCT:
            return{
                ...state,
                products:state.products.filter((_,i)=> i !== action.payload)
            }
        case UPDATE_PRODUCT:
            return{
                ...state,
                products:state.products.map((item,i)=>
                i === action.payload.index ?action.payload.updateProduct : item
                )    
            }
            default :
            return state        
    }
}


export default prodcutReducer