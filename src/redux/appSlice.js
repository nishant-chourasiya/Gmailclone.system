import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
    name:"appSlice",

    initialState:{
          Open:false,
          emails:null,
          selectedEmail:null,
          searchText:'',
          authUser:null,
          isLoading: true,
          isSidebarOpen: true
        
    },
    reducers:{
        setOpen:(state,action)=>{
            state.Open = action.payload
        },
        setEmails:(state,action)=>{
            state.emails = action.payload
        },
        setselectedEmail:(state,action)=>{
            state.selectedEmail = action.payload
        },
        setSearchtext:(state,action)=>{
            state.searchText = action.payload

        },
        setAuthUser:(state,action)=>{
            state.authUser = action.payload
            state.isLoading = false;
        },
        setIssidebarOpen:(state , action)=>{
            state.isSidebarOpen = action.payload

        },
        togglesidebar:(state)=>{
            state.isSidebarOpen = !state.isSidebarOpen;
        }

    }
})

export const {setOpen, setEmails, setselectedEmail, setSearchtext, setAuthUser ,setIssidebarOpen, togglesidebar} = appSlice.actions;

export default appSlice.reducer;