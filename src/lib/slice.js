import { createSlice, nanoid } from "@reduxjs/toolkit";

const Slice = createSlice({
    name: "counter",
    initialState:{
        value: 0,
        users: [],
        setName: 'Umayer',
    },
    reducers:{
        increment: (v) => {
            v.value += 1
        },
        plus: (v,action) => {
            v.value += action.payload
        },
        addUser: (v,action) => {
            const data = {
                id: nanoid(),
                name: action.payload
            }
            v.users.push(data)
        },
        removeUser: (v,action) => {
            const filter = v.users.filter(v => v.id !== action.payload)
            v.users = filter
        },
        setValue: (v,action) => {
            v.setName = action.payload
        }
    }
})

export const { increment,plus,addUser,removeUser,setValue } = Slice.actions
export default Slice.reducer