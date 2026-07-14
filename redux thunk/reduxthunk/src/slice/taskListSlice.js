import { createAsyncThunk } from "@reduxjs/toolkit"

const initialstate = {
    taskList : [],
    is_loading : false ,
    error : "",
}