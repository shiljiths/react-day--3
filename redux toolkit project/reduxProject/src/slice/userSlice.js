import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    User : []
}

const UserSlice = createSlice({
    name :'user',
    initialState ,
    reducers : ()=>{
        setUsers :(state , action)=>{
            state.User = [...state.User , action.payload]
        }
        deleteUser : (state , action)=> {
            state.user = state .user.fil
        }
    }  
})
export const {setUsers} = UserSlice.actions
export default UserSlice.reducer    