import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';


const initialState = {
  pastes:localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes"))
  : []
}

export const Pasteslice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes",JSON.stringify(state.pastes))
      toast.success("Paste Created Successfully")

    },
    updateToPastes: (state,action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item)=>
      item._id === paste._id);
      if(index>= 0){
        state.pastes[index] = paste;
        localStorage.setItem("pastes",JSON.stringify(state.pastes))
        toast.success("Updated Successfully")
      }
      
    },
    resetAllPastes: (state, action) => {
      state.pastes=[];
      localStorage.removeItem("pastes");
    
    },
    removeFromPaste: (state, action) =>{
        const pasteId = action.payload;

        console.log(pasteId)
        const index = state.pastes.findIndex((item)=>
        item._id === pasteId);

        if(index>=0){
          state.pastes.splice(index,1);

          localStorage.getItem("pastes",JSON.stringify(state.pastes))
          toast.success("Deleted successfully")
        }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes,removeFromPaste } = Pasteslice.actions

export default Pasteslice.reducer